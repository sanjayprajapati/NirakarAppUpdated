import React from 'react';
import {View,Text} from 'react-native';
import {useTheme} from '@/theme';
import {useAppSelector} from '@/store';
import {menu,type MenuName} from '../config/menuConfig';
export function FeaturePlaceholder({name}:{name:MenuName}) {
 const {colors}=useTheme(); const lang=useAppSelector(s=>s.preferences.language);
 const item=menu.find(x=>x.name===name);
 return <View style={{flex:1,backgroundColor:colors.background,justifyContent:'center',alignItems:'center',padding:24,gap:12}}><Text style={{color:colors.text,fontSize:24,fontWeight:'600',textAlign:'center'}}>{item?.[lang]}</Text><Text style={{color:colors.muted,textAlign:'center'}}>{lang==='hi'?'यह सुविधा विकासाधीन है।':'This feature is under development.'}</Text></View>;
}
