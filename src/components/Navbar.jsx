import {useState} from 'react';import {Link,NavLink} from 'react-router-dom';import {ShoppingBag,Menu,X} from 'lucide-react';
import Img from './Img.jsx';import {useCart} from '../context/CartContext.jsx';
export default function Navbar(){const [m,setM]=useState(false);const {count,setOpen}=useCart();
return <header className="nav"><Link to="/" className="brand" onClick={()=>setM(false)}><span className="logo"><Img name="logo" ext="webp" alt="MM" eager/></span>Mutton Maharaja</Link>
<nav className={m?'open':''}>{[['/','Home'],['/about','About Us'],['/menu','Menu'],['/contact','Contact']].map(([to,l])=><NavLink key={to} to={to} onClick={()=>setM(false)}>{l}</NavLink>)}</nav>
<button className="icon" aria-label={`Cart, ${count} items`} onClick={()=>setOpen(true)}><ShoppingBag/>{count>0&&<b>{count}</b>}</button>
<Link className="btn now" to="/menu">Order now</Link>
<button className="icon burger" aria-label="Toggle menu" aria-expanded={m} onClick={()=>setM(!m)}>{m?<X/>:<Menu/>}</button></header>}
