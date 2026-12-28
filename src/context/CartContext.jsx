import {createContext,useContext,useEffect,useState} from 'react';
import {menu} from '../data/menuData.js';
const Ctx=createContext();export const useCart=()=>useContext(Ctx);
const load=()=>{try{return JSON.parse(localStorage.getItem('mm-cart'))||{}}catch{return {}}};
export function CartProvider({children}){
const [cart,setCart]=useState(load);const [open,setOpen]=useState(false);
useEffect(()=>{try{localStorage.setItem('mm-cart',JSON.stringify(cart))}catch{}},[cart]);
const setQty=(id,q)=>setCart(c=>{const n={...c};if(q>0)n[id]=Math.min(q,99);else delete n[id];return n});
const items=menu.filter(m=>cart[m.id]).map(m=>({...m,qty:cart[m.id]}));
const count=items.reduce((s,i)=>s+i.qty,0),total=items.reduce((s,i)=>s+i.qty*i.price,0);
return <Ctx.Provider value={{cart,items,count,total,setQty,clear:()=>setCart({}),open,setOpen}}>{children}</Ctx.Provider>}
