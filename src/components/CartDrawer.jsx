import {useEffect,useRef,useState} from 'react';import {Link} from 'react-router-dom';import {X,Trash2} from 'lucide-react';
import {useCart} from '../context/CartContext.jsx';import {inr} from '../utils/currencyFormatter.js';import {orderUrl} from '../utils/whatsappOrder.js';
import useOnline from './useOnline.js';
import Qty from './Qty.jsx';
const blank={name:'',phone:'',address:'',note:''};
export default function CartDrawer(){const {items,count,total,setQty,clear,open,setOpen}=useCart();
const [f,setF]=useState(()=>{try{return JSON.parse(sessionStorage.getItem('mm-form'))||blank}catch{return blank}});const [busy,setBusy]=useState(false);const lock=useRef(false);const online=useOnline();
useEffect(()=>{try{sessionStorage.setItem('mm-form',JSON.stringify(f))}catch{}},[f]);const [err,setErr]=useState({});const [link,setLink]=useState('');
useEffect(()=>{const k=e=>e.key==='Escape'&&setOpen(false);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
useEffect(()=>setLink(''),[items.map(i=>i.id+i.qty).join(),f]);
if(!open)return null;
const submit=e=>{e.preventDefault();if(lock.current||!online)return;const x={};if(f.name.trim().length<2)x.name='Enter your name.';
if(!/^(\+?91)?[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g,'')))x.phone='Enter a 10-digit mobile number.';
if(f.address.trim().length<10)x.address='Enter your full delivery address.';setErr(x);
if(!Object.keys(x).length){const u=orderUrl(items,f);lock.current=true;setBusy(true);window.open(u,'_blank','noopener');setTimeout(()=>{lock.current=false;setBusy(false);setLink(u)},1500)}};
const field=(k,l,A='input')=><label>{l}<A value={f[k]} autoComplete={{name:'name',phone:'tel',address:'street-address'}[k]} onChange={e=>setF({...f,[k]:e.target.value})}/>{err[k]&&<em role="alert">{err[k]}</em>}</label>;
return <div className="shade" onClick={()=>setOpen(false)}><aside role="dialog" aria-modal="true" aria-label="Your cart" onClick={e=>e.stopPropagation()}>
{busy&&<div className="loader" role="status"><i/>Opening WhatsApp…</div>}
<div className="row"><h2>Your cart ({count})</h2><button autoFocus className="icon" aria-label="Close cart" onClick={()=>setOpen(false)}><X/></button></div>
{!items.length?<><p>Your cart is empty.</p><Link className="btn" to="/menu" onClick={()=>setOpen(false)}>Explore the menu</Link></>:<>
{items.map(i=><div className="line" key={i.id}><div><strong>{i.name}</strong><small>{i.portion}, {inr(i.price)} each</small></div><Qty id={i.id}/><span>{inr(i.price*i.qty)}</span><button className="icon" aria-label={`Remove ${i.name}`} onClick={()=>setQty(i.id,0)}><Trash2 size={18}/></button></div>)}
<div className="row"><strong>Subtotal</strong><strong>{inr(total)}</strong></div><button className="text" onClick={clear}>Clear cart</button>
<form onSubmit={submit} noValidate>{field('name','Name')}{field('phone','Phone number')}{field('address','Delivery address','textarea')}{field('note','Special instructions (optional)','textarea')}
<button className="btn" disabled={busy||!online}>{!online?'You are offline':busy?'Opening WhatsApp…':'Place order on WhatsApp'}</button>
<small>This sends an enquiry. The restaurant will confirm availability and fulfilment.</small>
{link&&<p className="ok" role="status">Your message is ready. Press send in WhatsApp; the restaurant will then confirm. <a href={link} target="_blank" rel="noreferrer">WhatsApp didn’t open? Tap here.</a></p>}</form></>}
</aside></div>}
