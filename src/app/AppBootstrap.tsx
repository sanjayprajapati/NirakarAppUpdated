import React,{useEffect} from 'react';
import {StatusBar} from 'react-native';
import {useAppSelector} from '@/store';
import {useTheme} from '@/theme';
import i18n from '@/localization';
import RootNavigator from '@/navigation/RootNavigator';
export function AppBootstrap(){const language=useAppSelector(s=>s.preferences.language);const {isDark}=useTheme();useEffect(()=>{void i18n.changeLanguage(language);},[language]);return <><StatusBar barStyle={isDark?'light-content':'dark-content'}/><RootNavigator/></>;}
