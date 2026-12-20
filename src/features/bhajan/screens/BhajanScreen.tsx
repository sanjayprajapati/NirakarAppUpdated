import React,{useState} from 'react';
import {View,Alert,ActivityIndicator} from 'react-native';
import {useAppSelector,useAppDispatch} from '@/store';
import {Page,Card,Picture,LinkButton,Field,Collection,AppText,AppButton,useWords,useContentReadQuery,useContentWriteMutation,type Row} from '../../shared/ContentUI';
export default function BhajanScreen(){const w=useWords();return <Collection path='all-bhajans' field='result' paged={true} render={r=><Card><Picture url={r.coverImage}/><AppText variant='heading'>{r.title}</AppText><AppText muted>{r.author}</AppText><AppText>{r.content}</AppText><LinkButton url={r.audio} title={w('सुनें','Listen')}/></Card>}/>;}