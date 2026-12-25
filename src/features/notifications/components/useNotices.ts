import {useEffect,useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useContentReadQuery} from '../../shared/ContentUI';
const key='ns-notices-read-v1';let ids:string[]=[];let loaded=false;let pending:Promise<void>|undefined;const listeners=new Set<(v:string[])=>void>();
function load(){if(!pending)pending=AsyncStorage.getItem(key).then(raw=>{const v=JSON.parse(raw||'[]');if(Array.isArray(v))ids=v.filter(x=>typeof x==='string');}).catch(()=>{}).then(()=>{loaded=true;listeners.forEach(fn=>fn(ids));});return pending;}
export function useNotices(){const q=useContentReadQuery('notifications?platform=app',{pollingInterval:30000});const [read,setRead]=useState(ids);useEffect(()=>{listeners.add(setRead);if(loaded)setRead(ids);else void load();return()=>{listeners.delete(setRead);};},[]);const rows=Array.isArray(q.currentData?.rows)?q.currentData.rows:[];async function mark(values:string[]){await load();ids=[...new Set([...ids,...values])];listeners.forEach(fn=>fn(ids));try{await AsyncStorage.setItem(key,JSON.stringify(ids));}catch{}}return {q,rows,read,mark,unread:rows.filter(r=>!read.includes(r._id)).length};}
