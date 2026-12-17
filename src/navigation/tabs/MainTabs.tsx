import React from 'react';
import {Text} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useTheme} from '@/theme';
import {useAppSelector} from '@/store';
import {menu} from '../config/menuConfig';
import {screens} from '../config/screens';
import type {MainTabParams,TabName} from '../types/navigation.types';
const Tab=createBottomTabNavigator<MainTabParams>();
const names:TabName[]=['Home','Satsang','Sahitya','Reflections','Profile'];
const icons:Record<TabName,string>={Home:'⌂',Satsang:'◉',Sahitya:'▤',Reflections:'◇',Profile:'○'};
export default function MainTabs(){const {colors}=useTheme();const lang=useAppSelector(s=>s.preferences.language);return <Tab.Navigator screenOptions={{headerShown:false,tabBarActiveTintColor:colors.primary,tabBarInactiveTintColor:colors.muted,tabBarStyle:{backgroundColor:colors.surface,borderTopColor:colors.border},tabBarLabelStyle:{fontSize:11}}}>{names.map(name=><Tab.Screen key={name} name={name} component={screens[name]} options={{title:menu.find(x=>x.name===name)?.[lang],tabBarIcon:({color,size})=><Text style={{color,fontSize:size}}>{icons[name]}</Text>}}/>)}</Tab.Navigator>;}
