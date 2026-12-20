import React,{useState} from 'react';
import {View,Alert,ActivityIndicator} from 'react-native';
import {useAppSelector,useAppDispatch} from '@/store';
import {Page,Card,Picture,LinkButton,Field,Collection,AppText,AppButton,useWords,useContentReadQuery,useContentWriteMutation,type Row} from '../../shared/ContentUI';
export default function DonationScreen(){return <Collection path='payments/history' field='donations' paged={false} render={r=><Card><AppText variant='heading'>₹{Number(r.amount||0)/100}</AppText><AppText>{r.status}</AppText><AppText>{String(r.createdAt||'').slice(0,10)}</AppText></Card>}/>;}