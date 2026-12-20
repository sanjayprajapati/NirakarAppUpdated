import auth from '@react-native-firebase/auth';
import {GoogleSignin,isSuccessResponse} from '@react-native-google-signin/google-signin';
import * as Keychain from 'react-native-keychain';
import {API_BASE_URL} from '@/config/env';
import {attachAppCheck} from '@/services/firebase/appCheckHeaders';
import type {Session} from '@/features/auth/session';
GoogleSignin.configure({webClientId:"296570904864-ikt4cbhj55l16ngpa44ppba0sd74ruos.apps.googleusercontent.com"});
const service=__DEV__?'nirakar.session.dev.v1':'nirakar.session.v1';
export function expired(token:string):boolean {
  try {
    const part=token.split('.')[1];
    if(!part)return true;
    const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    let bits=0,value=0,decoded='';
    for(const c of part.replace(/-/g,'+').replace(/_/g,'/').replace(/=+$/,'')){
      const n=alphabet.indexOf(c); if(n<0)return true;
      value=(value<<6)|n;bits+=6;
      if(bits>=8){bits-=8;decoded+=String.fromCharCode((value>>bits)&255);}
    }
    const {exp}=JSON.parse(decoded);
    return typeof exp!=='number'||exp<=Date.now()/1000;
  }catch{return true;}
}
export type Validation = {status:'valid';session:Session}|{status:'invalid'|'unavailable'};
export async function request(path:string, options:RequestInit={}) {
  const headers = await attachAppCheck(new Headers(options.headers));
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),15000);
  try { const response=await fetch(`${API_BASE_URL}${path}`,{...options,headers,signal:controller.signal});
    const data=await response.json().catch(()=>null); return {response,data};
  } finally {clearTimeout(timer);}
}
export async function validateSession(s:Session):Promise<Validation>{
  if(expired(s.token))return {status:'invalid'};
  try {const {response,data}=await request('user/me',{headers:{Authorization:`Bearer ${s.token}`}});
    if(response.status===403 && ['APP_CHECK_REQUIRED','APP_CHECK_INVALID'].includes(data?.code))return {status:'unavailable'};
    if([401,403,404].includes(response.status))return {status:'invalid'};
    if(!response.ok||!data?.success)return {status:'unavailable'};
    if(!data.user||data.user.isBlocked||data.user._id!==s.user._id)return {status:'invalid'};
    const {_id,name,email,role,isBlocked,userStatus}=data.user;
    return {status:'valid',session:{token:s.token,user:{_id,name,email,role,isBlocked,userStatus}}};
  }catch{return {status:'unavailable'};}
}
export async function saveSession(s:Session){if(!await Keychain.setGenericPassword('session',JSON.stringify(s),{service}))throw new Error('Secure storage failed');}
export async function restoreSession():Promise<Session|null>{
  const saved=await Keychain.getGenericPassword({service});if(!saved)return null;
  try{const s=JSON.parse(saved.password) as Session;if(s?.token&&s.user?._id&&!s.user.isBlocked&&!expired(s.token))return s;}catch{}
  await logout();return null;
}
let loginPending:Promise<Session|null>|null=null;
export function login():Promise<Session|null>{
  if(loginPending)return loginPending;
  loginPending=performLogin().finally(()=>{loginPending=null;});return loginPending;
}
async function performLogin():Promise<Session|null>{
  try{await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog:true});const result=await GoogleSignin.signIn();if(!isSuccessResponse(result))return null;
    const token=result.data.idToken;if(!token)throw new Error('Google ID token missing');
    const credential=await auth().signInWithCredential(auth.GoogleAuthProvider.credential(token));
    const idToken=await credential.user.getIdToken(true);
    const {response,data}=await request('auth/firebase-login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken})});
    if(!response.ok||!data?.success||!data.token||!data.user?._id||data.user.isBlocked)throw new Error(
      `Login rejected: HTTP ${response.status} | ${
        typeof data?.code === 'string'
          ? data.code.replace(/[^A-Z0-9_]/g, '').slice(0, 80)
          : 'UNKNOWN_CODE'
      }`
    );
    const checked=await validateSession({token:data.token,user:{_id:data.user._id}});
    if(checked.status!=='valid')throw new Error('Session verification failed');
    await saveSession(checked.session);return checked.session;
  }catch(e){await logout();throw e;}
}
export async function logout(){await Keychain.resetGenericPassword({service});await Promise.allSettled([auth().signOut(),GoogleSignin.signOut()]);}
