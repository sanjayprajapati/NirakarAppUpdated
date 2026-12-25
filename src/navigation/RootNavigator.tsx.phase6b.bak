import React,{useState} from 'react';
import {Text,Pressable,Image,View} from 'react-native';
import {NavigationContainer,DefaultTheme,DarkTheme,createNavigationContainerRef} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import FeatureIcon from '@/components/common/FeatureIcon';
import {useTheme} from '@/theme';
import {useAppSelector} from '@/store';
import MainTabs from './tabs/MainTabs';
import DrawerContent from './drawer/DrawerContent';
import {menu,type MenuName} from './config/menuConfig';
import {screens} from './config/screens';
import type {RootParams,TabName} from './types/navigation.types';
const Stack=createNativeStackNavigator<RootParams>();
const ref=createNavigationContainerRef<RootParams>();
const tabs=['Home','Satsang','Sahitya','Reflections','Profile'] as const;
function isTab(name:MenuName):name is TabName{return (tabs as readonly string[]).includes(name);}
export default function RootNavigator(){const {colors,isDark}=useTheme();const lang=useAppSelector(s=>s.preferences.language);const [open,setOpen]=useState(false);const base=isDark?DarkTheme:DefaultTheme;const theme={...base,colors:{...base.colors,primary:colors.primary,background:colors.background,card:colors.surface,text:colors.text,border:colors.border,notification:colors.accent}};
function select(name:MenuName){setOpen(false);if(!ref.isReady())return;if(isTab(name)){ref.navigate('Main',{screen:name});}else{ref.navigate(name);}}
return <><NavigationContainer ref={ref} theme={theme}><Stack.Navigator screenOptions={{headerTintColor:colors.text,headerStyle:{backgroundColor:colors.surface}}}><Stack.Screen name="Main" component={MainTabs} options={{title:lang==='hi'?'निराकार सतगुरु':'Nirakar Satguru',headerTitle:()=> <View style={{flexDirection:'row',alignItems:'center',gap:8}}><Image source={require('../assets/images/satsang_logo.webp')} style={{width:30,height:30}} resizeMode='contain'/><Text style={{color:colors.text,fontSize:17,fontWeight:'700'}}>{lang==='hi'?'निराकार सतगुरु':'Nirakar Satguru'}</Text></View>,headerRight:()=> <Pressable accessibilityLabel={lang==='hi'?'सूचनाएँ':'Notifications'} onPress={()=>select('Notifications')} hitSlop={10}><FeatureIcon name='Notifications' color={colors.primary}/></Pressable>,headerLeft:()=> <Pressable accessibilityRole="button" accessibilityLabel={lang==='hi'?'मेनू':'Menu'} onPress={()=>setOpen(true)} hitSlop={12} style={{marginRight:16}}><Text style={{fontSize:25,color:colors.primary}}>☰</Text></Pressable>}}/>{menu.filter((item):item is typeof menu[number] & {name:Exclude<MenuName,TabName>}=>!isTab(item.name)).map(item=><Stack.Screen key={item.name} name={item.name} component={screens[item.name]} options={{title:item[lang]}}/>)}</Stack.Navigator></NavigationContainer><DrawerContent visible={open} onClose={()=>setOpen(false)} onSelect={select}/></>;}
