
import React, {useState} from 'react';
import { tdee } from '../utils';
export default function Nutrition(){
  const [weight,setWeight]=useState(70);
  const [height,setHeight]=useState(175);
  const [age,setAge]=useState(30);
  const [sex,setSex]=useState('male');
  const [res,setRes]=useState(null);
  const calc=async ()=>{
    const r = await tdee({weight,height,age,sex,activity:1.4});
    setRes(r);
  }
  return (<div className="card"><h2>Nutrition</h2>
    <div><input className="input" value={weight} onChange={e=>setWeight(e.target.value)} /> kg</div>
    <div><input className="input" value={height} onChange={e=>setHeight(e.target.value)} /> cm</div>
    <div><input className="input" value={age} onChange={e=>setAge(e.target.value)} /> years</div>
    <div><select className="input" value={sex} onChange={e=>setSex(e.target.value)}><option value="male">Male</option><option value="female">Female</option></select></div>
    <button className="button" onClick={calc}>Calculate TDEE</button>
    {res && <div className="card small">BMR: {res.bmr} kcal — TDEE: {res.tdee} kcal</div>}
  </div>)
}
