from pydantic import BaseModel

class signUpRequest(BaseModel):
    name : str
    email : str
    password : str