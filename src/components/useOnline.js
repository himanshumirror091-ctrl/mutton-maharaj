import {useSyncExternalStore} from 'react';
const sub=f=>{addEventListener('online',f);addEventListener('offline',f);return()=>{removeEventListener('online',f);removeEventListener('offline',f)}};
export default()=>useSyncExternalStore(sub,()=>navigator.onLine);
