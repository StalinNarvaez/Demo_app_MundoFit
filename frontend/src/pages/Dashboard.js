
import React from 'react';
export default function Dashboard(){
  return (<div>
    <div className="card"><h2>Welcome to GlobalFit Demo</h2><p className="small">Use the nav to explore features. Try coach/nutrition/shop/timer.</p></div>
    <div className="grid">
      <div className="card"><h3>Quick Actions</h3><button className="button" onClick={()=>window.location='/explore'}>Explore Exercises</button></div>
      <div className="card"><h3>Start a Workout</h3><button className="button" onClick={()=>window.location='/timer'}>Open Timer</button></div>
      <div className="card"><h3>Manage Programs</h3><button className="button" onClick={()=>window.location='/coach'}>Coach Panel</button></div>
    </div>
  </div>)
}
