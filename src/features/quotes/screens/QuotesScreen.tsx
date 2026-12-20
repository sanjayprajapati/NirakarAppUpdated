import React,{useState} from 'react';
import {View,Alert,ActivityIndicator} from 'react-native';
import {useAppSelector,useAppDispatch} from '@/store';
import {Page,Card,Picture,LinkButton,Field,Collection,AppText,AppButton,useWords,useContentReadQuery,useContentWriteMutation,type Row} from '../../shared/ContentUI';
export default function QuotesScreen(){return <Collection path='quotes' field='data' paged={true} render={r=><Card><Picture url={r.image}/><AppText variant='heading'>{r.text}</AppText><AppText muted>{r.author}</AppText></Card>}/>;}