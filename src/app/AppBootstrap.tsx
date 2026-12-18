import {restoreSession} from '@/services/firebase/google';
import {setSession} from '@/features/auth/session';
import {useAppDispatch} from '@/store';
import React,{useEffect} from 'react';
import {StatusBar} from 'react-native';
import {useAppSelector} from '@/store';
import {useTheme} from '@/theme';
import i18n from '@/localization';
import RootNavigator from '@/navigation/RootNavigator';
export function AppBootstrap(){const dispatch=useAppDispatch();useEffect(()=>{void restoreSession().then(s=>dispatch(setSession(s))).catch(()=>dispatch(setSession(null)));},[dispatch]);const language=useAppSelector(s=>s.preferences.language);const {isDark}=useTheme();useEffect(()=>{void i18n.changeLanguage(language);},[language]);return <><StatusBar barStyle={isDark?'light-content':'dark-content'}/><RootNavigator/></>;}
