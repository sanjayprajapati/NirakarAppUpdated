import React from 'react';
import {Text,type TextProps} from 'react-native';
import {useTheme,typography} from '@/theme';
export default function AppText({variant='body',muted=false,style,...props}:TextProps & {variant?:keyof typeof typography;muted?:boolean}){const {colors}=useTheme();return <Text {...props} style={[{color:muted?colors.muted:colors.text,fontSize:typography[variant],fontWeight:variant==='heading'||variant==='title'?'700':'400'},style]}/>;}
