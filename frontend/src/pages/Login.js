
import React, {useState} from 'react';
import { login } from '../utils';
export default function Login(){
  const [email,setEmail]=useState('user@demo.com');
  const [password,setPassword]=useState('pass123');
  const [msg,setMsg]=useState('');
  const handle = async ()=>{
    try{
      const res = await login({email,password});
      localStorage.setItem('token', res.access_token);
      localStorage.setItem('user', JSON.stringify(res.user));
      setMsg('Welcome '+res.user.email);
    }catch(e){ setMsg('Login failed'); }
  }
  return (<div className="card">
    <h2>Login</h2>
    <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
    <input className="input" value={password} type="password" onChange={e=>setPassword(e.target.value)} />
    <button className="button" onClick={handle}>Login</button>
    <p className="small">{msg}</p>
  </div>)
}
