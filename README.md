
GlobalFit Demo (Full features - Fake DB)
=======================================

This package contains a full demo with a fake in-memory database so you can test users, coach, nutrition, admin, purchases and a timer without external services.

How to run (local):
1. Backend:
   cd backend
   pip install -r requirements.txt
   python -m uvicorn main:app --reload --port 8000
2. Frontend (open a new terminal):
   cd frontend
   npm install
   npm start
   Open http://localhost:3000

Demo accounts:
- admin@demo.com / admin123  (admin)
- coach@demo.com / secret123 (coach)
- nutri@demo.com / secret123 (nutri)
- user@demo.com / pass123 (user)

Notes:
- This demo uses a fake in-memory DB (resets on app restart).
- Tokens are simple "token:<email>" strings for demo purposes only.
