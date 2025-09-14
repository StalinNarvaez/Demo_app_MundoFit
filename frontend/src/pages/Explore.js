
import React, {useEffect, useState} from 'react';
import { listExercises, listPrograms } from '../utils';
export default function Explore(){
  const [ex,setEx]=useState([]);
  const [ps,setPs]=useState([]);
  useEffect(()=>{ listExercises().then(r=>setEx(r.exercises)); listPrograms().then(r=>setPs(r.programs)); },[]);
  return (<div>
    <div className="card"><h2>Explore</h2></div>
    <div className="card"><h3>Exercises</h3><ul>{ex.map(e=><li key={e.id}>{e.name} - {e.description}</li>)}</ul></div>
    <div className="card"><h3>Programs</h3><ul>{ps.map(p=><li key={p.id}>{p.title} - ${p.price} {p.published? '(published)':''}</li>)}</ul></div>
  </div>)
}
