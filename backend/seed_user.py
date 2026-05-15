from app.database import SessionLocal, engine
from app import models, schemas, auth
from app.crud import get_user_by_username, create_user

models.Base.metadata.create_all(bind=engine)

USERNAME = "testuser"
PASSWORD = "Password123!"

if __name__ == "__main__":
    db = SessionLocal()
    try:
        existing = get_user_by_username(db, USERNAME)
        if existing:
            print(f"User '{USERNAME}' already exists.")
        else:
            hashed = auth.get_password_hash(PASSWORD)
            create_user(db, schemas.UserCreate(username=USERNAME, password=PASSWORD), hashed)
            print(f"Created user '{USERNAME}' with password '{PASSWORD}'.")
    finally:
        db.close()
