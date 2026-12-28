// Edit prices and items here. Photo: public/images/<image>.jpg
const handi=(cat,dish,image,prices)=>['1 kg','½ kg','¼ kg','100 g'].map((portion,i)=>({id:`${image}-${i}`,cat,name:dish,portion,price:prices[i],image,desc:`Traditional ${dish.toLowerCase()}.`}));
const one=(id,cat,name,portion,price,image,desc)=>({id,cat,name,portion,price,image,desc});
export const categories=['All','Handi Mutton','Handi Chicken','Thali','Breads & Rice','Sweets','Sides & Extras'];
export const menu=[
...handi('Handi Mutton','Handi Mutton','handi-mutton',[1600,800,400,160]),
...handi('Handi Chicken','Handi Chicken','handi-chicken',[800,400,200,80]),
one('mt','Thali','Mutton Thali','1 thali',220,'mutton-thali','2 pieces of mutton, 1 plate rice or 5 tawa rotis, salad and papad.'),
one('em','Thali','Extra Mutton','Add-on',80,'mutton-thali','Extra mutton for your thali.'),
one('ct','Thali','Chicken Thali','1 thali',150,'chicken-thali','2 pieces of chicken, 1 plate rice or 4 rotis, salad and papad.'),
one('ec','Thali','Extra Chicken','Add-on',45,'chicken-thali','Extra chicken for your thali.'),
one('sw','Sweets','Maharaja Sweets','1 piece',50,'sweets','Sweet finish, priced per piece.'),
...[['Tawa Roti','1 piece',10,'roti'],['Butter Roti','1 piece',20,'roti'],['Plain Paratha','1 piece',30,'paratha'],['Lachha Paratha','1 piece',50,'paratha'],['Rice','Full plate',50,'rice'],['Rice','Half plate',30,'rice']].map(([n,p,r,img],i)=>one('b'+i,'Breads & Rice',n,p,r,img,n==='Rice'?'Plate of rice.':'Bread to go with your handi.')),
one('sl','Sides & Extras','Sattu Litti','1 piece',30,'sattu-litti','Litti with sattu filling.'),
one('kl','Sides & Extras','Mutton Keema Litti','1 piece',80,'keema-litti','Litti with mutton keema filling.')];
