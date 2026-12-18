import {createApi,fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {API_BASE_URL} from '@/config/env';
export const baseApi=createApi({reducerPath:'api',baseQuery:fetchBaseQuery({baseUrl:API_BASE_URL,timeout:15000,prepareHeaders:(headers,{getState})=>{const token=(getState() as {auth?:{session?:{token:string}}}).auth?.session?.token;if(token)headers.set('Authorization',`Bearer ${token}`);return headers;}}),endpoints:()=>({})});
