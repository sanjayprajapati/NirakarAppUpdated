import {checkSession} from '@/services/auth/sessionManager';

import {useAppDispatch} from '@/store';
import React,{useEffect} from 'react';
import {StatusBar,AppState} from 'react-native';
import {useAppSelector} from '@/store';
import {useTheme} from '@/theme';
import i18n from '@/localization';
import RootNavigator from '@/navigation/RootNavigator';
import {
  initializeAppCheck,
  getAppCheckToken,
} from '@/services/firebase/appCheck';
export function AppBootstrap(){const dispatch=useAppDispatch();useEffect(() => {
  void (async () => {
    try {
      await initializeAppCheck();

      if (__DEV__) {
        const token = await getAppCheckToken();

        console.log(
          '[AppCheck] Token available:',
          Boolean(token),
        );
      }
    } catch (error) {
      if (__DEV__) {
        console.warn(
          '[AppCheck] Initialization or token request failed',
          error,
        );
      }
    }
  })();
}, []);useEffect(()=>{void checkSession().catch(()=>{});const sub=AppState.addEventListener('change',state=>{if(state==='active')void checkSession().catch(()=>{});});return ()=>sub.remove();},[dispatch]);const language=useAppSelector(s=>s.preferences.language);const {isDark}=useTheme();useEffect(()=>{void i18n.changeLanguage(language);},[language]);return <><StatusBar barStyle={isDark?'light-content':'dark-content'}/><RootNavigator/></>;}
