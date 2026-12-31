from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.schemas.auth import signUpRequest


app = FastAPI()
origin = ["http://127.0.0.1:5500"]
app.add_middleware(CORSMiddleware,
                   allow_origins = origin,
                   allow_credentials = True,
                   allow_methods = ["*"],
                   allow_headers = ["*"])


@app.post("/signup")

def signup(user:signUpRequest):
    return {"message":"Signup data received sucessfully",
    "name":user.name,
    "email":user.email}
    
