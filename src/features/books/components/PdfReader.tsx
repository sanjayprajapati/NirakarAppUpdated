import React,{useState,useEffect} from 'react';
import {Modal,View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Pdf from 'react-native-pdf';
import {useAppSelector} from '@/store';
import {useTheme} from '@/theme';
import {AppButton,AppText,LinkButton,useWords} from '../../shared/ContentUI';
export default function PdfReader({url,item}:{url?:string;item:string}){
 const w=useWords(),{colors}=useTheme(),user=useAppSelector(s=>s.auth.session?.user._id);
 const [open,O]=useState(false),[page,P]=useState(1),[total,T]=useState(0),[error,E]=useState(false);
 const key='nirakar.reading.v1:'+user+':'+encodeURIComponent(item);
 useEffect(()=>{O(false);},[key,url]);
 if(!url||!/^https:\/\/[^\s]+$/i.test(url)||!user)return null;
 return <><AppButton title={w('ऐप में PDF पढ़ें','Read PDF in app')} onPress={async()=>{let n=1;try{n=Number(await AsyncStorage.getItem(key))||1;}catch{} P(Math.max(1,n));T(0);E(false);O(true);}}/><Modal visible={open} onRequestClose={()=>O(false)} animationType="slide"><SafeAreaView style={{flex:1,backgroundColor:colors.background,padding:8,gap:8}}><AppButton title={w('बंद करें','Close')} onPress={()=>O(false)}/>{open&&!error&&<Pdf source={{uri:url,cache:false}} trustAllCerts={false} page={page} minScale={1} maxScale={4} style={{flex:1,width:'100%'}} onLoadComplete={n=>{T(n);P(p=>Math.min(p,n));}} onPageChanged={(p,n)=>{P(p);T(n);void AsyncStorage.setItem(key,String(p)).catch(()=>{});}} onError={()=>E(true)}/>} {error?<><AppText>{w('PDF नहीं खुल सकी','Unable to open PDF')}</AppText><LinkButton url={url} title={w('बाहर खोलें','Open externally')}/></>:<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><AppButton disabled={page<=1} title={w('पिछला','Previous')} onPress={()=>P(p=>Math.max(1,p-1))}/><AppText>{page} / {total||'–'}</AppText><AppButton disabled={!total||page>=total} title={w('अगला','Next')} onPress={()=>P(p=>Math.min(total,p+1))}/></View>}</SafeAreaView></Modal></>;
}
