import {inr} from './currencyFormatter.js';
export function orderUrl(items,c){
const total=items.reduce((s,i)=>s+i.price*i.qty,0);
const text=['*Order enquiry: Mutton Maharaja*','',...items.map(i=>`• ${i.name} (${i.portion}) x ${i.qty} @ ${inr(i.price)} = ${inr(i.price*i.qty)}`),'',`Subtotal: ${inr(total)}`,'',`Name: ${c.name.trim()}`,`Phone: ${c.phone.trim()}`,`Address: ${c.address.trim()}`,`Instructions: ${c.note.trim()||'None'}`,'','Please confirm availability and fulfilment.'].join('\n');
return `https://wa.me/917070999777?text=${encodeURIComponent(text)}`;}
