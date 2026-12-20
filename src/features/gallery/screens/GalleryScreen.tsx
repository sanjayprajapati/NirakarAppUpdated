import React,{useState} from 'react';
import {View,Alert,ActivityIndicator} from 'react-native';
import {useAppSelector,useAppDispatch} from '@/store';
import {Page,Card,Picture,LinkButton,Field,Collection,AppText,AppButton,useWords,useContentReadQuery,useContentWriteMutation,type Row} from '../../shared/ContentUI';
export default function GalleryScreen(){const w=useWords();return <Collection path='gallery/images' field='data' paged={true} render={r=><Card><Picture url={r.image?.url}/><AppText>{r.title||r.event?.title}</AppText><LinkButton url={r.image?.url} title={w('फोटो खोलें','Open photo')}/></Card>}/>;}