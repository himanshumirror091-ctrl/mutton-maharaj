import {useCart} from '../context/CartContext.jsx';
export default function Qty({id}){const {cart,setQty}=useCart();const q=cart[id]||0;
return <span className="qty"><button aria-label="Decrease quantity" onClick={()=>setQty(id,q-1)}>−</button><output>{q}</output><button aria-label="Increase quantity" onClick={()=>setQty(id,q+1)}>+</button></span>}
