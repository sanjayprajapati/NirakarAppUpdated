import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
export type User = {_id:string; name?:string; email?:string; role?:string[]; isBlocked?:boolean; userStatus?:string};
export type Session = {token:string; user:User};
const initialState:{ready:boolean; session:Session|null}={ready:false,session:null};
const slice=createSlice({name:'auth',initialState,reducers:{setSession:(s,a:PayloadAction<Session|null>)=>{s.session=a.payload;s.ready=true;}}});
export const {setSession}=slice.actions;
export default slice.reducer;
