import {Link} from 'react-router-dom';
import {ArrowRight,Check,MessageCircle,ShoppingBag,Utensils} from 'lucide-react';
import Img from '../components/Img.jsx';
import FoodCard from '../components/FoodCard.jsx';
import {menu} from '../data/menuData.js';
import About from './About.jsx';
import {BIZ} from '../data/business.js';

export default function Home(){return <>
  <section className="hero">
    <div className="heroimg"><Img name="hero-food" ext="webp" alt="Handi mutton" eager/></div>
    <div className="hero-copy"><p className="eyebrow">{BIZ.tagline}</p><h1>Experience the Royal Taste of Handi Mutton</h1><p className="lead">Traditional flavours, hearty meals and a royal food experience.</p>
      <div className="hero-actions"><Link className="btn" to="/menu">Explore our menu <ArrowRight size={17}/></Link><a className="btn alt" href={`https://wa.me/91${BIZ.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Order on WhatsApp</a></div>
      <div className="hero-note"><span><Check size={15}/> Browse the menu</span><span><Check size={15}/> Confirm your order on WhatsApp</span></div>
    </div><img className="seal" src={`${import.meta.env.BASE_URL}images/logo.webp`} alt="Mutton Maharaja emblem"/>
  </section>
  <section className="featured-section"><div className="section-heading"><div><p className="eyebrow">A few favourites</p><h2>From the handi and thali</h2></div><Link className="text-link" to="/menu">See full menu <ArrowRight size={16}/></Link></div><div className="grid">{menu.filter(m=>['handi-mutton-1','handi-chicken-1','mt'].includes(m.id)).map(m=><FoodCard key={m.id} item={m}/>)}</div></section>
  <section className="how-section"><div className="section-heading"><div><p className="eyebrow">Simple ordering</p><h2>Your meal, in three steps</h2></div><p className="how-intro">Choose your dishes and send your request directly to us.</p></div><div className="steps-grid">
    <article className="step-card"><span className="step-icon"><Utensils/></span><small>01</small><h3>Explore the menu</h3><p>Browse handi favourites, thalis, breads and more.</p></article>
    <article className="step-card"><span className="step-icon"><ShoppingBag/></span><small>02</small><h3>Build your cart</h3><p>Choose portions and quantities before you send your request.</p></article>
    <article className="step-card"><span className="step-icon"><MessageCircle/></span><small>03</small><h3>Confirm on WhatsApp</h3><p>Send your order enquiry. We will confirm availability and fulfilment.</p></article>
  </div></section>
  <About/>
</>}
