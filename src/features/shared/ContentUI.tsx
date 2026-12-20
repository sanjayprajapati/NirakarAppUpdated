import React,{useState,type PropsWithChildren} from 'react';
import {View,ScrollView,Image,Linking,RefreshControl,ActivityIndicator,TextInput,Alert} from 'react-native';
import {baseApi} from '@/services/api/baseApi';
import {useTheme} from '@/theme';
import {useAppSelector} from '@/store';
import AppText from '@/components/common/AppText';
import AppButton from '@/components/common/AppButton';
import AppCard from '@/components/common/AppCard';
export type Row=Record<string,any>;
const api=baseApi.enhanceEndpoints({addTagTypes:['Content']}).injectEndpoints({endpoints:b=>({contentRead:b.query<Row,string>({query:path=>path,providesTags:['Content']}),contentWrite:b.mutation<unknown,{url:string;method:string;body?:unknown}>({query:x=>x,invalidatesTags:['Content']})})});
export const {useContentReadQuery,useContentWriteMutation}=api;
export function useWords(){const hi=useAppSelector(s=>s.preferences.language)==='hi';return (h:string,e:string)=>hi?h:e;}
export function Page({children,refresh,busy=false}:{children:React.ReactNode;refresh?:()=>void;busy?:boolean}){const {colors}=useTheme();return <ScrollView style={{flex:1,backgroundColor:colors.background}} contentContainerStyle={{padding:16,gap:12}} refreshControl={refresh?<RefreshControl refreshing={busy} onRefresh={refresh}/>:undefined}>{children}</ScrollView>;}
export function Card({children}:PropsWithChildren){return <AppCard><View style={{gap:10}}>{children}</View></AppCard>;}
export function Picture({url}:{url?:string}){return typeof url==='string'&&/^https:\/\//i.test(url)?<Image source={{uri:url}} style={{width:'100%',height:190,borderRadius:12}} resizeMode="contain"/>:null;}
export function LinkButton({url,title}:{url?:string;title:string}){const w=useWords();return typeof url==='string'&&/^https:\/\//i.test(url)?<AppButton title={title} onPress={()=>{void Linking.openURL(url).catch(()=>Alert.alert(w('लिंक नहीं खुला','Could not open link')));}}/>:null;}
export function Field({value,onChangeText,label}:{value:string;onChangeText:(v:string)=>void;label:string}){const {colors}=useTheme();return <View><AppText muted>{label}</AppText><TextInput value={value} onChangeText={onChangeText} style={{color:colors.text,borderColor:colors.border,borderWidth:1,borderRadius:10,padding:12}}/></View>;}
export function Collection({path,field,render,paged=false,filter}:{path:string;field:string;render:(r:Row)=>React.ReactNode;paged?:boolean;filter?:(r:Row)=>boolean}){const [page,setPage]=useState(1);const w=useWords();const q=useContentReadQuery(path+(paged?(path.includes('?')?'&':'?')+'page='+page+'&limit=10':''));const raw=q.currentData?.[field];const rows=Array.isArray(raw)?raw.filter(filter||(()=>true)):[];return <Page refresh={()=>{void q.refetch();}} busy={q.isFetching}>{q.isLoading?<ActivityIndicator/>:q.isError?<Card><AppText>{w('डेटा उपलब्ध नहीं है','Unable to load data')}</AppText><AppButton title={w('पुनः प्रयास','Retry')} onPress={()=>{void q.refetch();}}/></Card>:<>{rows.length===0?<AppText muted>{w('अभी कोई सामग्री नहीं','No content available')}</AppText>:rows.map((r,i)=><React.Fragment key={String(r._id||r.slug||i)}>{render(r)}</React.Fragment>)}{paged&&<View style={{gap:8}}><AppButton disabled={page===1} title={w('पिछला पृष्ठ','Previous page')} onPress={()=>setPage(p=>p-1)}/><AppText>{page}</AppText><AppButton disabled={q.isFetching||!Array.isArray(raw)||raw.length<10||q.currentData?.hasMore===false||q.currentData?.pagination?.hasNextPage===false} title={w('अगला पृष्ठ','Next page')} onPress={()=>setPage(p=>p+1)}/></View>}</>}</Page>;}
export {AppText,AppButton};
