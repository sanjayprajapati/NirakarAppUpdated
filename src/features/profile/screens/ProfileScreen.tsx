import React,{useState} from 'react';
import {Alert,ActivityIndicator} from 'react-native';
import {checkSession} from '@/services/auth/sessionManager';
import {Page,Card,Picture,Field,AppText,AppButton,LinkButton,useWords,useContentReadQuery,useContentWriteMutation} from '../../shared/ContentUI';
export default function ProfileScreen(){
 const w=useWords(),q=useContentReadQuery('user/me'),u=q.currentData?.user;
 const [name,setName]=useState<string|null>(null),[send,m]=useContentWriteMutation();
 const value=name??u?.name??''; const valid=value.trim().length>=2&&value.trim().length<=50;
 async function save(){try{await send({url:'user/update-profile',method:'PATCH',body:{name:value.trim()}}).unwrap();setName(null);await checkSession();Alert.alert(w('नाम सहेजा गया','Name saved'));}catch{Alert.alert(w('अपडेट असफल','Update failed'));}}
 return <Page refresh={()=>{void q.refetch();}} busy={q.isFetching}>
 {q.isLoading?<ActivityIndicator/>:q.isError||!u?<Card><AppText>{w('प्रोफाइल उपलब्ध नहीं','Profile unavailable')}</AppText><AppButton title={w('पुनः प्रयास','Retry')} onPress={()=>{void q.refetch();}}/></Card>:<>
 <Card><AppText variant='heading'>{w('मेरी प्रोफाइल','My profile')}</AppText><Picture url={u.avatar?.url}/><AppText>{u.name||'—'}</AppText><AppText muted>{w('ईमेल','Email')}</AppText><AppText>{u.email||'—'}</AppText><AppText muted>{w('मोबाइल','Mobile')}</AppText><AppText>{u.mobile||'—'}</AppText></Card>
 <Card><AppText variant='heading'>{w('प्रोफाइल संपादित करें','Edit profile')}</AppText><Field label={w('नाम','Name')} value={value} onChangeText={setName}/>{!valid&&<AppText muted>{w('नाम 2 से 50 अक्षरों का होना चाहिए।','Name must contain 2–50 characters.')}</AppText>}<AppButton loading={m.isLoading} disabled={!valid||value.trim()===u.name} title={w('सहेजें','Save')} onPress={()=>{void save();}}/><AppButton disabled={m.isLoading||name===null} title={w('रद्द करें','Cancel')} onPress={()=>setName(null)}/></Card>
 <Card><AppText variant='heading'>{w('सदस्यता','Membership')}</AppText><AppText>{u.membershipTier||'—'} · {u.membershipStatus||'—'}</AppText></Card></>}
 <Card><AppText variant='heading'>{w('खाता प्रबंधन','Account management')}</AppText><AppText>{w('खाता हटाने का अनुरोध वेबसाइट पर करें।','Request account deletion on the website.')}</AppText><LinkButton url='https://nirakarsatguru.org/delete-account' title={w('खाता हटाने की जानकारी','Account deletion information')}/></Card>
 </Page>;
}
