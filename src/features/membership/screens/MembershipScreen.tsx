import React,{useState} from 'react';
import {View,Alert,ActivityIndicator} from 'react-native';
import {useAppSelector,useAppDispatch} from '@/store';
import {Page,Card,Picture,LinkButton,Field,Collection,AppText,AppButton,useWords,useContentReadQuery,useContentWriteMutation,type Row} from '../../shared/ContentUI';
export default function MembershipScreen(){return <Collection path='membership/history' field='memberships' paged={false} render={r=><Card><AppText variant='heading'>{r.membershipTier}</AppText><AppText>₹{Number(r.amount||0)/100} · {r.status}</AppText><AppText>{String(r.purchasedAt||'').slice(0,10)}</AppText></Card>}/>;}