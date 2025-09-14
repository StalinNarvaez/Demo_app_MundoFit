
import React, {useEffect, useState} from 'react';
import { adminStats } from '../utils';
export default function Admin(){
  const [data,setData]=useState(null); const [msg,setMsg]=useState('');
  const load=async ()=>{ try{ const token=localStorage.getItem('token'); const r=await adminStats(token); setData(r); }catch(e){ setMsg('Not authorized or failed') } }
  return (<div className="card"><h2>Admin</h2><button className="button" onClick={load}>Load Stats</button><pre className="small">{data?JSON.stringify(data,null,2):msg}</pre></div>)
}
