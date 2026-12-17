import React from 'react';import {ActivityIndicator,View} from 'react-native';import {useTheme} from '@/theme';
export default function AppLoader(){const {colors}=useTheme();return <View style={{padding:24}}><ActivityIndicator color={colors.primary} size="large"/></View>;}
