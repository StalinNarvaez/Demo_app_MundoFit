
import React, {useState} from 'react';
import { createProgram } from '../utils';
export default function Coach(){
  const [title,setTitle]=useState('');
  const [price,setPrice]=useState(9.99);
  const [msg,setMsg]=useState('');
  const handle=async ()=>{
    const token = localStorage.getItem('token');
    try{
      const res = await createProgram(token, {title, price, published:true, description:'Made with love'});
      setMsg('Program created: '+res.program.title);
    }catch(e){ setMsg('Create failed'); }
  }
  return (<div className="card"><h2>Coach Panel</h2>
    <input className="input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
    <input className="input" placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} />
    <button className="button" onClick={handle}>Create Program</button>
    <p className="small">{msg}</p>
  </div>)
}
