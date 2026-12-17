import React,{type PropsWithChildren} from 'react';import {SafeAreaView} from 'react-native-safe-area-context';import {useTheme} from '@/theme';
export default function AppScreen({children}:PropsWithChildren){const {colors}=useTheme();return <SafeAreaView style={{flex:1,backgroundColor:colors.background}}>{children}</SafeAreaView>;}
