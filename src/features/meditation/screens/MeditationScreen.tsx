import MeditationTimer from '../components/MeditationTimer';
import {MediaPlayer} from '../../shared/MediaPlayer';
import React,{useState} from 'react';
import {View,Alert,ActivityIndicator} from 'react-native';
import {useAppSelector,useAppDispatch} from '@/store';
import {Page,Card,Picture,LinkButton,Field,Collection,AppText,AppButton,useWords,useContentReadQuery,useContentWriteMutation,type Row} from '../../shared/ContentUI';
export default function MeditationScreen(){const w=useWords();return <View style={{flex:1}}><Collection path='mobile/sessions' field='meditation' filter={r=>r.category==='meditation'} render={r=><Card><AppText variant='heading'>{r.name}</AppText><AppText>{r.description}</AppText><AppText>{r.startTime} – {r.endTime}</AppText><LinkButton url={r.zoomUrl} title={w('जुड़ें','Join')}/><MediaPlayer url={r.audioUrl} title={w('सुनें','Listen')}/></Card>} header={<MeditationTimer/>}/></View>;}