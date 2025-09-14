
import React, {useState, useRef, useEffect} from 'react';
export default function Timer(){
  const [running,setRunning]=useState(false);
  const [time,setTime]=useState(0);
  const ref = useRef(null);
  useEffect(()=>{ if(running){ ref.current = setInterval(()=> setTime(t=>t+1),1000) } else { clearInterval(ref.current) } return ()=>clearInterval(ref.current) },[running]);
  return (<div className="card"><h2>Interval Timer</h2>
    <div style={{fontSize:40}}>{Math.floor(time/60)}:{('0'+time%60).slice(-2)}</div>
    <div style={{marginTop:10}}>
      <button className="button" onClick={()=>setRunning(true)}>Start</button>
      <button className="button" onClick={()=>setRunning(false)}>Stop</button>
      <button className="button" onClick={()=>{setTime(0); setRunning(false)}}>Reset</button>
    </div>
    <p className="small">This is a demo timer — for real app you'd support intervals/rounds/spotify sync.</p>
  </div>)
}
