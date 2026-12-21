import React,{useState} from 'react';
import {Modal,View,ActivityIndicator} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {WebView} from 'react-native-webview';
import {AppButton,AppText,LinkButton,useWords} from './ContentUI';
import {useTheme} from '@/theme';
export function MediaPlayer({url,videoId,title}:{url?:string;videoId?:string;title:string}){
 const w=useWords(),{colors}=useTheme();const [open,setOpen]=useState(false),[failed,F]=useState(false);
 const id=videoId&&/^[A-Za-z0-9_-]{11}$/.test(videoId)?videoId:undefined;
 const safe=typeof url==='string'&&/^https:\/\/[^\s<>"']+$/i.test(url)?url:undefined;
 if(!id&&!safe)return null;
 const escape=(s:string)=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
 const html=`<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0;background:#111;display:flex;align-items:center;justify-content:center;height:100vh">${id?`<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/${id}" allow="encrypted-media; fullscreen" allowfullscreen></iframe>`:`<audio style="width:95%" controls preload="metadata" src="${escape(safe!)}"></audio>`}</body></html>`;
 return <><AppButton title={title} onPress={()=>{F(false);setOpen(true);}}/><Modal visible={open} onRequestClose={()=>setOpen(false)} animationType="slide"><SafeAreaView style={{flex:1,backgroundColor:colors.background,padding:12,gap:12}}><AppButton title={w('बंद करें','Close')} onPress={()=>setOpen(false)}/>{open&&!failed&&<WebView style={{flex:1}} source={{html,baseUrl:'https://nirakarsatguru.org/'}} originWhitelist={['*']} javaScriptEnabled={!!id} allowsFullscreenVideo mediaPlaybackRequiresUserAction mixedContentMode="never" allowFileAccess={false} setSupportMultipleWindows={false} onError={()=>F(true)} onHttpError={()=>F(true)} startInLoadingState renderLoading={()=> <ActivityIndicator/>} onShouldStartLoadWithRequest={r=>r.url==='about:blank'||r.url==='https://nirakarsatguru.org/'||!!id&&/^https:\/\/(www\.)?youtube(-nocookie)?\.com\//.test(r.url)}/>}{failed&&<AppText>{w('मीडिया नहीं चल सका','Playback unavailable')}</AppText>}<View><LinkButton url={id?'https://www.youtube.com/watch?v='+id:safe} title={w('बाहर खोलें','Open externally')}/></View></SafeAreaView></Modal></>;
}
