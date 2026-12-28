import {useState} from 'react';
import {menu,categories} from '../data/menuData.js';import {inr} from '../utils/currencyFormatter.js';
const blank={name:'',portion:'',price:'',cat:categories[1],desc:''};
export default function Admin(){
const [list,setList]=useState(()=>[...menu]),[f,setF]=useState(blank),[msg,setMsg]=useState('');
const add=e=>{e.preventDefault();const price=Number(f.price);
if(!f.name.trim()||!f.portion.trim()||!(price>0))return setMsg('Fill in name, portion and a price above 0.');
const id='n'+Date.now();setList([...list,{...f,name:f.name.trim(),price,id,image:id}]);setF(blank);setMsg(`Added. Photo file name: ${id}.jpg. Download menu.json to publish.`)};
const save=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(list,null,1)],{type:'application/json'}));a.download='menu.json';a.click();setMsg('Downloaded. Upload menu.json to your website to publish.')};
const field=(k,l,type='text')=><label>{l}<input type={type} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}/></label>;
return <section><h1>Manage menu</h1><p>Changes go live only after you upload the downloaded menu.json.</p>
<form onSubmit={add} noValidate>{field('name','Item name')}{field('portion','Portion (for example 1 plate)')}{field('price','Price (₹)','number')}{field('desc','Description')}
<label>Category<select value={f.cat} onChange={e=>setF({...f,cat:e.target.value})}>{categories.slice(1).map(c=><option key={c}>{c}</option>)}</select></label><button className="btn">Add item</button></form>
<p role="status">{msg}</p><button className="btn" onClick={save}>Download menu.json</button>
{list.map(i=><div className="row item" key={i.id}><span>{i.name} ({i.portion}), {inr(i.price)}</span><button className="btn" onClick={()=>{setList(list.filter(x=>x.id!==i.id));setMsg(`${i.name} removed. Download menu.json to publish.`)}}>Remove</button></div>)}</section>}
