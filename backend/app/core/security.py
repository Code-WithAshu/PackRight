from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

ph = PasswordHasher()

def hash_password(password):
    Password_hash = ph.hash(password)
    return Password_hash

def verify_password(password_hash,password):

    try:
        return ph.verify(password_hash,password)
    except VerifyMismatchError:
        return False

 