import {useEffect,useState} from 'react';
import {Heart,RotateCcw,SlidersHorizontal,ShoppingBag} from 'lucide-react';
import {menu,categories} from '../data/menuData.js';
import FoodCard from '../components/FoodCard.jsx';
import {useCart} from '../context/CartContext.jsx';
import {inr} from '../utils/currencyFormatter.js';

const readFavorites=()=>{try{return JSON.parse(localStorage.getItem('mm-favorites'))||[]}catch{return []}};
export default function Menu(){
  const [cat,setCat]=useState('All'),[q,setQ]=useState(''),[sort,setSort]=useState('featured');
  const [favoritesOnly,setFavoritesOnly]=useState(false),[favorites,setFavorites]=useState(readFavorites);
  const {count,total,setOpen}=useCart();
  useEffect(()=>{const update=()=>setFavorites(readFavorites());window.addEventListener('mm-favorites-change',update);return()=>window.removeEventListener('mm-favorites-change',update)},[]);
  const list=menu.filter(m=>(cat==='All'||m.cat===cat)&&`${m.name} ${m.desc}`.toLowerCase().includes(q.trim().toLowerCase())&&(!favoritesOnly||favorites.includes(m.id)));
  if(sort==='price-asc')list.sort((a,b)=>a.price-b.price);
  if(sort==='price-desc')list.sort((a,b)=>b.price-a.price);
  const reset=()=>{setCat('All');setQ('');setSort('featured');setFavoritesOnly(false)};
  return <section className="menu-page">
    <div className="section-heading"><div><p className="eyebrow">Made for a royal appetite</p><h1>Our menu</h1><p>Find your favourites, then add them to your cart to order on WhatsApp.</p></div><span className="menu-mark"><SlidersHorizontal size={22}/></span></div>
    <div className="menu-tools">
      <label className="search-box"><span className="sr-only">Search menu</span><input type="search" aria-label="Search the menu" placeholder="Search dishes or descriptions" value={q} onChange={e=>setQ(e.target.value)}/></label>
      <label className="sort-box"><span>Sort by</span><select aria-label="Sort menu" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Recommended</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label>
      <button className={`favorites-filter ${favoritesOnly?'selected':''}`} aria-pressed={favoritesOnly} onClick={()=>setFavoritesOnly(!favoritesOnly)}><Heart size={17} fill={favoritesOnly?'currentColor':'none'}/> Favourites <span>{favorites.length}</span></button>
    </div>
    <div className="chips" aria-label="Menu categories">{categories.map(c=><button key={c} aria-pressed={c===cat} onClick={()=>setCat(c)}>{c}</button>)}</div>
    <div className="results-line"><p><strong>{list.length}</strong> {list.length===1?'item':'items'} {cat!=='All'?<span>in {cat}</span>:null}</p>{(q||cat!=='All'||sort!=='featured'||favoritesOnly)&&<button className="reset-button" onClick={reset}><RotateCcw size={15}/> Clear filters</button>}</div>
    {list.length?<div className="grid">{list.map(m=><FoodCard key={m.id} item={m}/>)}</div>:<div className="empty-state"><span className="empty-heart"><Heart/></span><h2>{favoritesOnly?'No saved favourites yet':'No dishes found'}</h2><p>{favoritesOnly?'Tap the heart on a dish to save it here.':'Try another search or clear your filters.'}</p><button className="btn" onClick={reset}>Show full menu</button></div>}
    {count>0&&<div className="mobile-cart"><div><strong>{count} {count===1?'item':'items'}</strong><small>{inr(total)} in your cart</small></div><button className="btn" onClick={()=>setOpen(true)}><ShoppingBag size={18}/> View cart</button></div>}
  </section>
}
