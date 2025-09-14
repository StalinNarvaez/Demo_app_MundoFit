
import React, {useState,useEffect} from 'react';
import { listPrograms, buyProgram } from '../utils';
export default function Shop(){
  const [progs,setProgs]=useState([]); const [msg,setMsg]=useState('');
  useEffect(()=>{ listPrograms().then(r=>setProgs(r.programs)); },[]);
  const buy=async (p)=>{ try{ const token=localStorage.getItem('token'); const res=await buyProgram(token,p.id,p.price); setMsg('Bought. Fee: '+res.purchase.platform_fee); }catch(e){ setMsg('Buy failed'); } }
  return (<div className="card"><h2>Shop / Marketplace</h2><ul>{progs.map(p=>(<li key={p.id}>{p.title} - ${p.price} <button className="button" onClick={()=>buy(p)}>Buy</button></li>))}</ul><p className="small">{msg}</p></div>)
}
