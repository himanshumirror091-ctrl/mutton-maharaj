import {useState} from 'react';
export default function Img({name,alt,ext='jpg',eager}){const [bad,setBad]=useState(false);
return bad?<span className="ph" role="img" aria-label={alt}>{alt}</span>:<img src={`${import.meta.env.BASE_URL}images/${name}.${ext}`} alt={alt} loading={eager?'eager':'lazy'} onError={()=>setBad(true)}/>}
