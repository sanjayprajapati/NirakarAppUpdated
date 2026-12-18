import React,{useState,type PropsWithChildren} from 'react';
import {View,Text,ActivityIndicator,Button} from 'react-native';
import {GoogleSigninButton} from '@react-native-google-signin/google-signin';
import {useAppDispatch,useAppSelector} from '@/store';
import {useTheme} from '@/theme';
import {login,logout} from '@/services/firebase/google';
import {setSession} from '@/features/auth/session';
import {baseApi} from '@/services/api/baseApi';
export function AuthGuard({children}:PropsWithChildren){const {ready,session}=useAppSelector(s=>s.auth);const lang=useAppSelector(s=>s.preferences.language);const {colors}=useTheme();const dispatch=useAppDispatch();const [busy,setBusy]=useState(false);const [error,setError]=useState(false);if(!ready)return <ActivityIndicator/>;if(session)return <>{children}</>;return <View style={{flex:1,justifyContent:'center',alignItems:'center',padding:24,backgroundColor:colors.background}}><Text style={{fontSize:24,color:colors.primary,marginBottom:16}}>जय निराकार</Text><Text style={{color:colors.text,marginBottom:16}}>{lang==='hi'?'इस सुविधा के लिए लॉगिन करें।':'Sign in to access this feature.'}</Text><GoogleSigninButton disabled={busy} size={GoogleSigninButton.Size.Wide} onPress={async()=>{setBusy(true);setError(false);try{const s=await login();if(s)dispatch(setSession(s));}catch{setError(true);}finally{setBusy(false);}}}/>{busy&&<ActivityIndicator/>}{error&&<Text style={{color:colors.error}}>{lang==='hi'?'लॉगिन असफल। पुनः प्रयास करें।':'Sign-in failed. Try again.'}</Text>}</View>;}
export function LogoutButton(){const dispatch=useAppDispatch();const lang=useAppSelector(s=>s.preferences.language);return <Button title={lang==='hi'?'लॉग आउट':'Sign out'} onPress={async()=>{await logout();dispatch(setSession(null));dispatch(baseApi.util.resetApiState());}}/>;}
