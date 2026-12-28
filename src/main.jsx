import React from 'react';import {createRoot} from 'react-dom/client';import {HashRouter} from 'react-router-dom';
import {menu} from './data/menuData.js';
import App from './App.jsx';import {CartProvider} from './context/CartContext.jsx';import './styles.css';
const boot=()=>createRoot(document.getElementById('root')).render(<HashRouter><CartProvider><App/></CartProvider></HashRouter>);
// public/menu.json (made by the admin page) replaces the built-in menu
fetch(`${import.meta.env.BASE_URL}menu.json`,{cache:'no-store'}).then(r=>r.json()).then(d=>{if(Array.isArray(d))menu.splice(0,menu.length,...d)}).catch(()=>{}).finally(boot);
