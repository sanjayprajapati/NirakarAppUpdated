import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
export type Mode = 'system' | 'light' | 'dark' | 'natural' | 'warmEarth' | 'darkPremium' | 'peacefulBlue' | 'softLavender' | 'pureMinimal';
export type Language = 'hi' | 'en';
const initialState: {mode: Mode; language: Language} = {mode: 'natural', language: 'hi'};
const slice = createSlice({name:'preferences',initialState,reducers:{setMode(s,a:PayloadAction<Mode>){s.mode=a.payload;},setLanguage(s,a:PayloadAction<Language>){s.language=a.payload;}}});
export const {setMode,setLanguage}=slice.actions;
export default slice.reducer;
