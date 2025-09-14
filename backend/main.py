
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .fake_db import db
from .auth import create_token_for_user, get_current_user
from pydantic import BaseModel
from typing import Optional

app = FastAPI(title="GlobalFit Demo (FakeDB)")
app.add_middleware(CORSMiddleware, allow_origins=['*'], allow_methods=['*'], allow_headers=['*'])

# Schemas
class RegisterIn(BaseModel):
    email: str
    password: str
    role: Optional[str] = "user"

class LoginIn(BaseModel):
    email: str
    password: str

# Auth
@app.post('/api/auth/register')
def register(payload: RegisterIn):
    if db.find_user_by_email(payload.email):
        raise HTTPException(status_code=400, detail="User exists")
    u = db.create_user(payload.email, payload.password, payload.role)
    return {"user": u}

@app.post('/api/auth/login')
def login(payload: LoginIn):
    u = db.find_user_by_email(payload.email)
    if not u or u['password'] != payload.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_token_for_user(u['email'])
    return {"access_token": token, "user": u}

# Exercises
@app.get('/api/exercises')
def exercises():
    return {"exercises": db.list_exercises()}

@app.post('/api/exercises')
def create_ex(payload: dict, user=Depends(get_current_user)):
    e = db.create_exercise(payload.get('name'), payload.get('description',''))
    return {"exercise": e}

# Programs
@app.get('/api/programs')
def programs():
    return {"programs": db.list_programs()}

@app.post('/api/programs')
def create_program(payload: dict, user=Depends(get_current_user)):
    p = db.create_program(user['id'], payload.get('title'), payload.get('description',''), payload.get('price',0.0), payload.get('published', False))
    return {"program": p}

# Purchases
@app.post('/api/purchases')
def purchase(payload: dict, user=Depends(get_current_user)):
    rec = db.purchase_program(user['id'], payload.get('program_id'), payload.get('amount',0.0))
    return {"purchase": rec}

# Sessions / sets
@app.post('/api/sessions/start')
def start_session(user=Depends(get_current_user)):
    s = db.start_session(user['id'])
    return {"session": s}

@app.post('/api/sessions/{session_id}/sets')
def add_set(session_id: int, payload: dict, user=Depends(get_current_user)):
    s = db.add_set(session_id, payload.get('exercise'), payload.get('reps'), payload.get('weight'), payload.get('rpe'))
    return {"set": s}

# Nutrition (demo)
@app.get('/api/nutrition/tdee')
def tdee(weight: float, height: float, age: int, sex: str = 'male', activity: float = 1.2):
    # simple Mifflin-St Jeor (kcal/day)
    if sex=='male':
        bmr = 10*weight + 6.25*height - 5*age + 5
    else:
        bmr = 10*weight + 6.25*height - 5*age - 161
    tdee = int(bmr * activity)
    return {"tdee": tdee, "bmr": int(bmr)}

# Admin
@app.get('/api/admin/stats')
def admin_stats(user=Depends(get_current_user)):
    if user['role']!='admin':
        raise HTTPException(status_code=403, detail="Not authorized")
    return {"users": list(db.users.values()), "programs": list(db.programs.values()), "purchases": db.purchases}
