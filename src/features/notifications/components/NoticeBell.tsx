import React from 'react';
import {Pressable,Text,View} from 'react-native';
import FeatureIcon from '@/components/common/FeatureIcon';
import {useTheme} from '@/theme';
import {useWords} from '../../shared/ContentUI';
import {useNotices} from './useNotices';
export default function NoticeBell({onPress}:{onPress:()=>void}){const {colors}=useTheme(),w=useWords(),{unread}=useNotices();return <Pressable accessibilityRole="button" accessibilityLabel={w('सूचनाएँ','Notifications')+' '+unread} onPress={onPress} hitSlop={10}><View><FeatureIcon name="Notifications" color={colors.primary}/>{unread>0&&<Text style={{position:'absolute',right:-8,top:-7,backgroundColor:'#B3261E',color:'white',fontSize:10,borderRadius:10,paddingHorizontal:4}}>{unread}</Text>}</View></Pressable>;}
