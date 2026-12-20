import React,{useState} from 'react';
import {View,Alert,ActivityIndicator} from 'react-native';
import {useAppSelector,useAppDispatch} from '@/store';
import {Page,Card,Picture,LinkButton,Field,Collection,AppText,AppButton,useWords,useContentReadQuery,useContentWriteMutation,type Row} from '../../shared/ContentUI';
import {setMode,setLanguage} from '@/store/preferences';
export default function SettingsScreen(){const w=useWords();const d=useAppDispatch();const {language,mode}=useAppSelector(s=>s.preferences);return <Page><Card><AppText variant='heading'>{w('भाषा','Language')}</AppText>{(['hi','en'] as const).map(x=><AppButton key={x} title={(language===x?'✓ ':'')+(x==='hi'?'हिन्दी':'English')} onPress={()=>d(setLanguage(x))}/>)}</Card><Card><AppText variant='heading'>{w('थीम','Theme')}</AppText>{(['system','light','dark'] as const).map((x,i)=><AppButton key={x} title={(mode===x?'✓ ':'')+w(['सिस्टम','हल्की','गहरी'][i],x)} onPress={()=>d(setMode(x))}/>)}</Card></Page>;}