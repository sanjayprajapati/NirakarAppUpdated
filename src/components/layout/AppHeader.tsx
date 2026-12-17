import React from 'react';import {View} from 'react-native';import AppText from '@/components/common/AppText';
export default function AppHeader({title}:{title:string}){return <View style={{padding:16}}><AppText variant="heading" accessibilityRole="header">{title}</AppText></View>;}
