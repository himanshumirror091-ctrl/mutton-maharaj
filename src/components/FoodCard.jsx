import {useState} from 'react';
import {Heart} from 'lucide-react';
import Img from './Img.jsx';
import Qty from './Qty.jsx';
import {useCart} from '../context/CartContext.jsx';
import {inr} from '../utils/currencyFormatter.js';

const readFavorites=()=>{try{return JSON.parse(localStorage.getItem('mm-favorites'))||[]}catch{return []}};
export default function FoodCard({item}){
  const {cart,setQty}=useCart();
  const [saved,setSaved]=useState(()=>readFavorites().includes(item.id));
  const toggleSaved=()=>{
    const current=readFavorites();
    const next=current.includes(item.id)?current.filter(id=>id!==item.id):[...current,item.id];
    try{localStorage.setItem('mm-favorites',JSON.stringify(next))}catch{}
    setSaved(next.includes(item.id));
    window.dispatchEvent(new Event('mm-favorites-change'));
  };
  const link=`https://wa.me/917070999777?text=${encodeURIComponent(`Hello Mutton Maharaja, I want to order: ${item.name} (${item.portion}) - ${inr(item.price)}. Please confirm availability.`)}`;
  return <article className="card">
    <div className="card-visual">
      <a className="order" target="_blank" rel="noreferrer" href={link}><div className="photo"><Img name={item.image} alt={item.name}/></div></a>
      <button className={`favorite ${saved?'is-saved':''}`} type="button" aria-label={saved?`Remove ${item.name} from favourites`:`Save ${item.name} to favourites`} aria-pressed={saved} onClick={toggleSaved}><Heart size={20} fill={saved?'currentColor':'none'}/></button>
    </div>
    <a className="order card-title" target="_blank" rel="noreferrer" href={link}><h3>{item.name}</h3><span>Order on WhatsApp</span></a>
    <small>{item.portion}</small><p>{item.desc}</p>
    <div className="row"><strong>{inr(item.price)}</strong>{cart[item.id]?<Qty id={item.id}/>:<button className="btn" onClick={()=>setQty(item.id,1)}>Add to cart</button>}</div>
  </article>
}
