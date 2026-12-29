from fastapi import FastAPI
from app.schemas.auth import signUpRequest
app = FastAPI()

@app.post("/signup")

def signup(user:signUpRequest):
    return {"message":"Signup data received sucessfully",
    "name":user.name,
    "email":user.email}
    
