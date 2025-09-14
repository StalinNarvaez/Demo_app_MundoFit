
# Simple in-memory fake DB for demo purposes.
from typing import Dict, List, Any
from datetime import datetime

class FakeDB:
    def __init__(self):
        self.reset()
    def reset(self):
        self.users: Dict[int, Dict[str, Any]] = {}
        self.next_user = 1
        self.exercises: Dict[int, Dict] = {}
        self.next_ex = 1
        self.programs: Dict[int, Dict] = {}
        self.next_prog = 1
        self.purchases: List[Dict] = []
        self.sessions: Dict[int, Dict] = {}
        self.next_session = 1
        self.sets = []
        # seed demo data
        self._seed()
    def _seed(self):
        # demo users: admin, coach, nutri, user
        self.create_user("admin@demo.com", "admin123", "admin")
        self.create_user("coach@demo.com", "secret123", "coach")
        self.create_user("nutri@demo.com", "secret123", "nutri")
        self.create_user("user@demo.com", "pass123", "user")
        # exercises
        self.create_exercise("Push-up", "Classic push-up")
        self.create_exercise("Squat", "Air squat")
        self.create_program(2, "Beginner Program", "3x week fullbody", 19.99, published=True)

    # users
    def create_user(self, email, password, role="user"):
        uid = self.next_user; self.next_user += 1
        self.users[uid] = {"id": uid, "email": email, "password": password, "role": role, "created_at": datetime.utcnow().isoformat()}
        return self.users[uid]
    def find_user_by_email(self, email):
        for u in self.users.values():
            if u["email"]==email: return u
        return None

    # exercises
    def create_exercise(self, name, description=""):
        eid = self.next_ex; self.next_ex += 1
        self.exercises[eid] = {"id": eid, "name": name, "description": description}
        return self.exercises[eid]
    def list_exercises(self):
        return list(self.exercises.values())

    # programs
    def create_program(self, owner_id, title, description="", price=0.0, published=False):
        pid = self.next_prog; self.next_prog += 1
        self.programs[pid] = {"id": pid, "owner_id": owner_id, "title": title, "description": description, "price": price, "published": published}
        return self.programs[pid]
    def list_programs(self, published_only=True):
        return [p for p in self.programs.values() if (not published_only) or p.get("published")]

    # purchases
    def purchase_program(self, user_id, program_id, amount, pct=0.20):
        fee = round(amount * pct, 2)
        coach_amount = round(amount - fee, 2)
        record = {"id": len(self.purchases)+1, "user_id": user_id, "program_id": program_id, "amount": amount, "platform_fee": fee, "coach_amount": coach_amount, "created_at": datetime.utcnow().isoformat()}
        self.purchases.append(record)
        return record

    # sessions & sets
    def start_session(self, user_id):
        sid = self.next_session; self.next_session += 1
        self.sessions[sid] = {"id": sid, "user_id": user_id, "started_at": datetime.utcnow().isoformat(), "sets": []}
        return self.sessions[sid]
    def add_set(self, session_id, exercise, reps, weight, rpe=None):
        s = {"id": len(self.sets)+1, "session_id": session_id, "exercise": exercise, "reps": reps, "weight": weight, "rpe": rpe}
        self.sets.append(s)
        if session_id in self.sessions:
            self.sessions[session_id]["sets"].append(s)
        return s

# single instance used by app
db = FakeDB()
