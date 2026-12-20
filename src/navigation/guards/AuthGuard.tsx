import React,{useState,type PropsWithChildren} from 'react';
import {View,Text,ActivityIndicator,Button} from 'react-native';
import {GoogleSigninButton} from '@react-native-google-signin/google-signin';
import {useAppDispatch,useAppSelector} from '@/store';
import {useTheme} from '@/theme';
import {login} from '@/services/firebase/google';
import {setSession} from '@/features/auth/session';
import {clearSession,checkSession} from '@/services/auth/sessionManager';
export function AuthGuard({children}:PropsWithChildren){const {ready,session,verified}=useAppSelector(s=>s.auth);const lang=useAppSelector(s=>s.preferences.language);const {colors}=useTheme();const dispatch=useAppDispatch();const [busy,setBusy]=useState(false);const [error,setError]=useState(false);if(!ready)return <ActivityIndicator/>;if(session&&!verified)return <View style={{flex:1,justifyContent:'center',padding:24}}><Text style={{color:colors.text}}>{lang==='hi'?'सत्र की पुष्टि नहीं हो सकी।':'Session verification unavailable.'}</Text><Button title="Retry" onPress={()=>{void checkSession().catch(()=>setError(true));}}/><LogoutButton/>{error&&<Text>Retry failed</Text>}</View>;if(session)return <>{children}</>;return <View style={{flex:1,justifyContent:'center',alignItems:'center',padding:24,backgroundColor:colors.background}}><Text style={{fontSize:24,color:colors.primary,marginBottom:16}}>जय निराकार</Text><Text style={{color:colors.text,marginBottom:16}}>{lang==='hi'?'इस सुविधा के लिए लॉगिन करें।':'Sign in to access this feature.'}</Text><GoogleSigninButton disabled={busy} size={GoogleSigninButton.Size.Wide} onPress={async()=>{setBusy(true);setError(false);try{const s=await login();if(s)dispatch(setSession(s));}catch (error) {
  console.error(
    'LOGIN_ERROR:',
    error instanceof Error ? error.message : 'Unknown error'
  );
  setError(true);
}finally{setBusy(false);}}}/>{busy&&<ActivityIndicator/>}{error&&<Text style={{color:colors.error}}>{lang==='hi'?'लॉगिन असफल। पुनः प्रयास करें।':'Sign-in failed. Try again.'}</Text>}</View>;}
export function LogoutButton(){const [error,setError]=useState(false);const lang=useAppSelector(s=>s.preferences.language);return <><Button title={lang==='hi'?'लॉग आउट':'Sign out'} onPress={async()=>{try{await clearSession();}catch{setError(true);}}}/>{error&&<Text>Sign out failed. Retry.</Text>}</>;}
