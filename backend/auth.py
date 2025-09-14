
# Simple token simulation (NOT secure, demo only)
from fastapi import HTTPException, Header
from typing import Optional
from .fake_db import db

def create_token_for_user(email: str):
    # token is "token:<email>"
    return f"token:{email}"

def get_current_user(authorization: Optional[str] = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Missing Authorization header")
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid token format")
    token = authorization.split(" ",1)[1]
    if not token.startswith("token:"):
        raise HTTPException(status_code=401, detail="Invalid token")
    email = token.split(":",1)[1]
    user = db.find_user_by_email(email)
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user
