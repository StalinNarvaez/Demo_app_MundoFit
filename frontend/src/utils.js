
const API='/api';
export async function login(credentials){
  const r=await fetch(API+'/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(credentials)});
  if(!r.ok) throw new Error('login failed');
  return r.json();
}
export async function register(user){
  const r=await fetch(API+'/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(user)});
  if(!r.ok) throw new Error('register failed');
  return r.json();
}
export async function listExercises(){ const r=await fetch(API+'/exercises'); return r.json(); }
export async function listPrograms(){ const r=await fetch(API+'/programs'); return r.json(); }
export async function createProgram(token,data){ const r=await fetch(API+'/programs',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify(data)}); return r.json(); }
export async function buyProgram(token,id,amount){ const r=await fetch(API+'/purchases',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({program_id:id,amount})}); return r.json(); }
export async function startSession(token){ const r=await fetch(API+'/sessions/start',{method:'POST',headers:{'Authorization':'Bearer '+token}}); return r.json(); }
export async function addSet(token,sessionId,set){ const r=await fetch(API+`/sessions/${sessionId}/sets`,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify(set)}); return r.json(); }
export async function tdee(data){ const q = new URLSearchParams(data).toString(); const r = await fetch(API+'/nutrition/tdee?'+q); return r.json(); }
export async function adminStats(token){ const r = await fetch(API+'/admin/stats',{headers:{'Authorization':'Bearer '+token}}); return r.json(); }
