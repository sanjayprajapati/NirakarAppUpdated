import React,{useState} from 'react';
import {View,Alert,ActivityIndicator} from 'react-native';
import {useAppSelector,useAppDispatch} from '@/store';
import {Page,Card,Picture,LinkButton,Field,Collection,AppText,AppButton,useWords,useContentReadQuery,useContentWriteMutation,type Row} from '../../shared/ContentUI';
export default function KidsEventsScreen(){return <Collection path='kids-events' field='data' paged={false} render={r=><Card><AppText variant='heading'>{r.title||r.name}</AppText><AppText>{r.description}</AppText><AppText>{String(r.startsAt||r.date||'').slice(0,10)}</AppText></Card>}/>;}