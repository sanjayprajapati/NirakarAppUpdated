import {store} from '@/store';
import {setSession,setUnverified} from '@/features/auth/session';
import {restoreSession,validateSession,logout,saveSession} from '@/services/firebase/google';
import {baseApi} from '@/services/api/baseApi';
let pending:Promise<void>|null=null;
export async function clearSession(){await logout();store.dispatch(setSession(null));store.dispatch(baseApi.util.resetApiState());}
export function checkSession(){if(pending)return pending;pending=run().finally(()=>{pending=null;});return pending;}
async function run(){const before=store.getState().auth;const s=before.ready?before.session:await restoreSession();if(!s){store.dispatch(setSession(null));return;}
store.dispatch(setUnverified(s));const result=await validateSession(s);
if(store.getState().auth.session!==s && store.getState().auth.session?.token!==s.token)return;
if(result.status==='invalid'){await clearSession();return;}
if(result.status==='valid'){await saveSession(result.session);store.dispatch(setSession(result.session));}
}
