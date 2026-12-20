import React from 'react';
import {Text} from 'react-native';
import {useAppSelector} from '@/store';
import {AuthGuard} from './AuthGuard';
export function RoleGuard({roles,children}:{roles:readonly string[];children:React.ReactNode}){const user=useAppSelector(s=>s.auth.session?.user);const lang=useAppSelector(s=>s.preferences.language);return <AuthGuard>{Array.isArray(user?.role)&&user.role.some(r=>roles.includes(r))?children:<Text>{lang==='hi'?'इस सुविधा की अनुमति नहीं है।':'Access denied.'}</Text>}</AuthGuard>;}
