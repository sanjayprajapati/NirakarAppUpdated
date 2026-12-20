import {createApi,fetchBaseQuery,type BaseQueryFn,type FetchArgs,type FetchBaseQueryError} from '@reduxjs/toolkit/query/react';
import {API_BASE_URL} from '@/config/env';
import {attachAppCheck} from '@/services/firebase/appCheckHeaders';
import {getAppCheckToken} from '@/services/firebase/appCheck';
const raw=fetchBaseQuery({baseUrl:API_BASE_URL,timeout:15000,prepareHeaders:async(headers,{getState})=>{const token=(getState() as {auth?:{session?:{token:string}}}).auth?.session?.token;if(token)headers.set('Authorization',`Bearer ${token}`);return attachAppCheck(headers);}});
const guarded:BaseQueryFn<string|FetchArgs,unknown,FetchBaseQueryError>=async(args,api,extra)=>{const result=await raw(args,api,extra);if(result.error&&(result.error.status===401||result.error.status===403)){const {checkSession}=await import('@/services/auth/sessionManager');void checkSession().catch(()=>{});}return result;};
export const baseApi=createApi({reducerPath:'api',baseQuery:guarded,endpoints:()=>({})});
