import auth from '@react-native-firebase/auth';
import {GoogleSignin,isSuccessResponse} from '@react-native-google-signin/google-signin';
import * as Keychain from 'react-native-keychain';
import {API_BASE_URL} from '@/config/env';
import type {Session} from '@/features/auth/session';
GoogleSignin.configure({webClientId:"296570904864-ikt4cbhj55l16ngpa44ppba0sd74ruos.apps.googleusercontent.com"});
const service='nirakar.session.v1';
export async function restoreSession():Promise<Session|null>{const saved=await Keychain.getGenericPassword({service});if(!saved)return null;const s=JSON.parse(saved.password) as Session; if(!s.token||!s.user?._id||s.user.isBlocked)return null;return s;}
export async function login():Promise<Session|null>{await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog:true});const result=await GoogleSignin.signIn();if(!isSuccessResponse(result))return null;const token=result.data.idToken;if(!token)throw new Error('Google ID token missing');const credential=await auth().signInWithCredential(auth.GoogleAuthProvider.credential(token));const idToken=await credential.user.getIdToken(true);const response=await fetch(`${API_BASE_URL}auth/firebase-login`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken})});const data=await response.json();if(!response.ok||!data.success||!data.token||!data.user?._id||data.user.isBlocked)throw new Error('Login rejected');const { _id,name,email,role,isBlocked,userStatus }=data.user;const session:Session={token:data.token,user:{_id,name,email,role,isBlocked,userStatus}};await Keychain.setGenericPassword('session',JSON.stringify(session),{service});return session;}
export async function logout(){await Keychain.resetGenericPassword({service});await Promise.allSettled([auth().signOut(),GoogleSignin.signOut()]);}
