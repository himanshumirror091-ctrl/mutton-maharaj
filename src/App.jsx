import {useEffect} from 'react';import {Routes,Route,useLocation} from 'react-router-dom';
import useOnline from './components/useOnline.js';
import Navbar from './components/Navbar.jsx';import Footer from './components/Footer.jsx';import CartDrawer from './components/CartDrawer.jsx';
import Admin from './pages/Admin.jsx';
import Home from './pages/Home.jsx';import About from './pages/About.jsx';import Menu from './pages/Menu.jsx';import Contact from './pages/Contact.jsx';
export default function App(){const online=useOnline();const {pathname}=useLocation();
useEffect(()=>{scrollTo(0,0);const t={'/about':'About Us','/menu':'Menu','/contact':'Contact'}[pathname];document.title=(t?t+' | ':'')+'Mutton Maharaja, Ranchi'},[pathname]);
return <><Navbar/>{!online&&<p className="offline" role="status">You are offline. Your cart is saved; ordering needs internet.</p>}<main><Routes><Route path="/about" element={<About/>}/><Route path="/menu" element={<Menu/>}/><Route path="/contact" element={<Contact/>}/><Route path="/MuttonMaharajaCNTRL" element={<Admin/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/><CartDrawer/></>}
