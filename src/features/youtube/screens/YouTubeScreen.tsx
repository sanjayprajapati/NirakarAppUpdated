import {MediaPlayer} from '../../shared/MediaPlayer';
import React,{useState} from 'react';
import {View,Alert,ActivityIndicator} from 'react-native';
import {useAppSelector,useAppDispatch} from '@/store';
import {Page,Card,Picture,LinkButton,Field,Collection,AppText,AppButton,useWords,useContentReadQuery,useContentWriteMutation,type Row} from '../../shared/ContentUI';
export default function YouTubeScreen(){const w=useWords();const [short,S]=useState(false);return <View style={{flex:1}}><AppButton title={short?w('वीडियो','Videos'):'Shorts'} onPress={()=>S(!short)}/><Collection path='youtube/fetch' key={String(short)} field={short?'shorts':'videos'} render={r=><Card><Picture url={r.snippet?.thumbnails?.high?.url||r.snippet?.thumbnails?.medium?.url}/><AppText>{r.snippet?.title}</AppText><MediaPlayer videoId={r.id?.videoId||(typeof r.id==='string'?r.id:undefined)} title={w('देखें','Watch')}/></Card>}/></View>;}