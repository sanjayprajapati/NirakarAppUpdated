import React,{useState} from 'react';
import {View,Alert,ActivityIndicator} from 'react-native';
import {useAppSelector,useAppDispatch} from '@/store';
import {ShareButton,Page,Card,Picture,LinkButton,Field,Collection,AppText,AppButton,useWords,useContentReadQuery,useContentWriteMutation,type Row} from '../../shared/ContentUI';
export default function QuotesScreen(){return <Collection path='quotes' field='data' paged={true} searchable searchFields={['text','author']} render={r=><Card><Picture url={r.image}/><AppText variant='heading'>{r.text}</AppText><AppText muted>{r.author}</AppText><ShareButton text={[r.text,r.author].filter(Boolean).join('\n')}/></Card>}/>;}