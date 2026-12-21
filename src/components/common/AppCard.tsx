import React from 'react';import {View,type ViewProps} from 'react-native';import {useTheme} from '@/theme';
export default function AppCard({style,...props}:ViewProps){const {colors,radius,spacing}=useTheme();return <View {...props} style={[{backgroundColor:colors.surface,borderColor:colors.border,borderWidth:1,elevation:1,borderRadius:radius.lg,padding:spacing.md,gap:spacing.sm},style]}/>;}
