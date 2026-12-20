import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
export type User = {_id:string; name?:string; email?:string; role?:string[]; isBlocked?:boolean; userStatus?:string};
export type Session = {token:string; user:User};
const initialState:{ready:boolean; session:Session|null;verified:boolean}={ready:false,session:null,verified:false};
const slice=createSlice({name:'auth',initialState,reducers:{setSession:(s,a:PayloadAction<Session|null>)=>{s.session=a.payload;s.ready=true;s.verified=!!a.payload;},setUnverified:(s,a:PayloadAction<Session>)=>{s.session=a.payload;s.ready=true;s.verified=false;}}});
export const {setSession,setUnverified}=slice.actions;
export default slice.reducer;
