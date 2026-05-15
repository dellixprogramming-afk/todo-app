# Full-Stack To-Do Application

A complete full-stack to-do application built with **FastAPI** (Python backend) and **React + TypeScript** (frontend). Features JWT authentication, task management, and a responsive UI with Tailwind CSS.

## Features

- **User Authentication**: Register, login, and JWT token management
- **CRUD Operations**: Create, read, update, and delete to-do items
- **Protected Routes**: Only authenticated users can access their tasks
- **Database**: SQLite with SQLAlchemy ORM
- **Logging**: Request logging middleware to `app.log`
- **Responsive UI**: Tailwind CSS styling
- **Type Safety**: Full TypeScript implementation on frontend

## Project Structure

```
todo-app/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py          # FastAPI app & routes
│   │   ├── database.py      # SQLAlchemy setup
│   │   ├── models.py        # Database models
│   │   ├── schemas.py       # Pydantic schemas
│   │   ├── auth.py          # JWT & password hashing
│   │   ├── crud.py          # Database operations
│   │   └── logging_middleware.py
│   ├── requirements.txt
│   ├── .env.example
│   └── seed_user.py         # Create test user
└── frontend/
    ├── src/
    │   ├── App.tsx          # Main React component
    │   ├── main.tsx         # Entry point
    │   ├── api/             # API service calls
    │   ├── context/         # Auth context
    │   ├── pages/           # Login, Register, Todos
    │   ├── components/      # Navbar, TodoItem, etc.
    │   └── types/           # TypeScript interfaces
    ├── package.json
    ├── vite.config.ts       # Vite configuration
    ├── tailwind.config.js
    └── .env.example
```

## Prerequisites

- Python 3.8+ (backend)
- Node.js 16+ (frontend)
- Git

## Installation & Setup

### Backend

```bash
cd backend

# Create virtual environment (optional)
python -m venv venv
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file (optional, defaults are provided)
cp .env.example .env

# Create test user
python seed_user.py

# Start server
python -m uvicorn app.main:app --reload --port 8000
```

**Backend will be available at**: `http://localhost:8000`

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend will be available at**: `http://localhost:3000`

## Default Test User

After running `python seed_user.py`:

- **Username**: `testuser`
- **Password**: `Password123!`

## API Endpoints

### Authentication
- `POST /register` - Register a new user
- `POST /login` - Login and receive JWT token
- `GET /protected` - Verify token (requires auth)

### To-Do Items (requires authentication)
- `GET /todos` - Get all user's to-dos
- `POST /todos` - Create a new to-do
- `PUT /todos/{id}` - Update a to-do
- `DELETE /todos/{id}` - Delete a to-do

## Building for Production

### Frontend
```bash
npm run build
```

Output will be in the `dist/` folder.

### Backend
Use Gunicorn or another WSGI server for production:
```bash
pip install gunicorn
gunicorn app.main:app
```

## Environment Variables

### Backend (.env)
```env
SECRET_KEY=your_secret_key_here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000
```

## Tech Stack

**Backend**:
- FastAPI
- SQLAlchemy
- python-jose (JWT)
- passlib (password hashing)
- Uvicorn

**Frontend**:
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router

## License

MIT
