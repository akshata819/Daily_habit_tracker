# 📱 Daily Habit Tracker - Complete Beginner's Guide

Welcome to the **Daily Habit Tracker** project! This is a beginner-friendly web application that helps you track your daily tasks and habits. Below is a detailed explanation of everything in this project.

---

## 🎯 What Is This Project?

The Daily Habit Tracker is a **to-do list application** built as a web service. Think of it like a digital notepad where you can:
- ✅ Create new tasks/habits to track
- 📝 Add descriptions to your tasks
- ✏️ Update task details
- 🗑️ Mark tasks as completed
- 📊 View all your tasks anytime

### Who Should Use This?

Perfect for anyone wanting to:
- Track daily habits (exercise, reading, meditation, etc.)
- Manage a to-do list
- Learn how web applications work

---

## 🏗️ How Is The Project Organized?

This project is organized into different folders, each with a specific purpose:

```
Daily_habit_tracker/
├── alembic/                    # Database version control
│   ├── versions/               # Database change history
│   ├── env.py                  # Alembic configuration
│   └── script.py.mako          # Migration template
├── app/                        # Main application code
│   ├── config.py               # Settings and configuration
│   ├── database.py             # Database connection setup
│   ├── main.py                 # Application entry point
│   ├── models/
│   │   └── todo.py             # Database table definitions
│   ├── routes/
│   │   └── todo.py             # API endpoints (the URLs)
│   └── schemas/
│       └── todo.py             # Data validation rules
├── alembic.ini                 # Alembic configuration file
├── requirements.txt            # List of dependencies
└── README.md                   # This file!
```

---

## 🔧 What Technologies Are Used?

### **FastAPI** ⚡
- **What it is:** A modern Python framework for building web applications
- **What it does:** It listens for requests and sends back data
- **Analogy:** Like a waiter in a restaurant - takes your order and brings your food back

### **SQLAlchemy** 🗄️
- **What it is:** A database tool that lets Python talk to databases
- **What it does:** Converts Python code into database commands
- **Why:** So you don't have to write complicated database language

### **Pydantic** ✔️
- **What it is:** A data validation library
- **What it does:** Checks that data is correct before using it
- **Example:** Makes sure a task title is not empty

### **Alembic** 📜
- **What it is:** A database migration tool
- **What it does:** Keeps track of changes to your database structure
- **Why:** So you can update your database safely without losing data

---

## 📊 Understanding The Data Structure (Todo Model)

Every task in this app has these properties:

| Property | Type | Meaning |
|----------|------|---------|
| **id** | Number | Unique identifier (1, 2, 3...) - automatically assigned |
| **title** | Text | The name of your task (required, max 255 characters) |
| **description** | Text | Details about the task (optional, can be left empty) |
| **completed** | True/False | Whether the task is done (default: False) |
| **created_at** | Date/Time | When the task was created (automatic) |
| **updated_at** | Date/Time | When the task was last modified (automatic) |

### Example Task:
```
ID: 1
Title: "Exercise for 30 minutes"
Description: "Morning jog or gym session"
Completed: false
Created: April 12, 2026 09:00 AM
Updated: April 12, 2026 09:00 AM
```

---

## 🛣️ API Endpoints (The URLs You Can Use)

The app provides several URLs you can visit to interact with tasks:

### 1. **Health Check** 🏥
```
GET /health
```
- **What it does:** Checks if the app is running
- **Response:** `{"status": "ok"}`

### 2. **List All Todos** 📋
```
GET /api/v1/todos
GET /api/v1/todos?completed=true    (only completed tasks)
GET /api/v1/todos?completed=false   (only incomplete tasks)
```
- **What it does:** Shows all your tasks (optionally filtered)
- **Response:** A list of task objects

### 3. **Create a New Todo** ➕
```
POST /api/v1/todos
```
- **Send:** `{"title": "Learn Python", "description": "Complete 5 lessons"}`
- **Response:** The newly created task with an ID

### 4. **Get One Specific Todo** 🔍
```
GET /api/v1/todos/1
```
- **What it does:** Shows just one task (by ID)
- **Response:** That specific task object

### 5. **Update a Todo** 🔄
```
PATCH /api/v1/todos/1
```
- **Send:** Any fields you want to change:
  - `{"title": "New title"}`
  - `{"completed": true}`
  - `{"description": "Updated description"}`
- **Response:** The updated task object

---

## 📁 Detailed File Explanations

### **app/main.py** - Application Entry Point
This is where your app starts. It:
- Creates the FastAPI application
- Connects the todo routes
- Sets up the health check endpoint

```python
app = FastAPI(title="Todo API", version="1.0.0")
# This is like opening your restaurant and putting up a sign!
```

### **app/database.py** - Database Connection
Handles all database connections:
- `engine`: The connection to your database
- `AsyncSessionLocal`: Creates new database sessions
- `get_db()`: Provides a database session to each request

**Key concept:** Every request gets its own database session to keep things organized.

### **app/config.py** - Settings & Configuration
Stores important settings like:
- Database URL (where the database is located)
- API credentials
- Environment variables

Think of it like a config file for your entire app.

### **app/models/todo.py** - Database Table Definition
Defines what a "Todo" looks like in the database:
```python
class Todo(Base):
    __tablename__ = "todos"  # Table name in database
    id = ...                 # ID field
    title = ...              # Title field
    # ... and so on
```

**Translation:** "A Todo has these columns in the database."

### **app/schemas/todo.py** - Data Validation Rules
Pydantic models that validate data:
- `TodoCreate`: Rules for creating a new todo (title required, description optional)
- `TodoUpdate`: Rules for updating a todo (all fields optional)
- `TodoOut`: What data is sent back to the user

**Translation:** "Here's what valid data looks like."

### **app/routes/todo.py** - API Endpoints
Defines all the URLs and what happens when you visit them:
1. List todos
2. Create a new todo
3. Get one todo
4. Update a todo

Each function handles one URL endpoint.

### **alembic/** - Database Migrations
- **Purpose:** Track changes to database structure over time
- **versions/:** Contains migration files (0001_initial.py, etc.)
- **env.py:** Alembic configuration
- **alembic.ini:** Migration settings

**Analogy:** Like version control (Git) but for your database structure.

---

## 🚀 Getting Started

### Step 1: Install Dependencies
```bash
pip install -r requirements.txt
```
**What this does:** Downloads all the tools (FastAPI, SQLAlchemy, etc.) needed to run the app

### Step 2: Set Up Database
```bash
alembic upgrade head
```
**What this does:** Creates the database tables based on migrations

### Step 3: Run The Application
```bash
uvicorn app.main:app --reload
```
**What this does:** Starts your web server at `http://localhost:8000`

### Step 4: Test The API
Visit `http://localhost:8000/docs` to see the interactive API documentation!

---

## 💡 How Data Flows Through The App

1. **User Makes a Request** → Sends data to an endpoint (e.g., POST /api/v1/todos)
2. **FastAPI Routes It** → Finds the correct function in routes/todo.py
3. **Validation Happens** → Pydantic checks the data is valid using schemas
4. **Database Operation** → SQLAlchemy talks to the database
5. **Response Sent Back** → FastAPI sends the result back to the user

```
User Request
    ↓
FastAPI Router
    ↓
Pydantic Validation (Schema)
    ↓
SQLAlchemy (Model)
    ↓
Database
    ↓
Response to User
```

---

## 📝 dependencies explained (requirements.txt)

Each library you need to install has a purpose:

- **fastapi**: Web framework for building APIs
- **sqlalchemy**: Database ORM (lets Python talk to databases)
- **pydantic**: Data validation
- **alembic**: Database migration tool
- **uvicorn**: Web server (runs your app)

---

## 🎓 Key Concepts For Beginners

### **API Endpoint**
A URL that your app responds to. Like a function you can call via HTTP.

### **Async/Await**
Makes requests faster by allowing the app to handle multiple requests at the same time.

### **ORM (SQLAlchemy)**
Instead of writing SQL: `SELECT * FROM todos WHERE id=1`
You write Python: `await db.get(Todo, 1)`

### **Schema**
Defines the shape of your data - like a template for what fields are needed.

### **Model**
The Python representation of a database table.

### **Migration**
A tracked change to your database structure that can be applied or reversed.

---

## 🔄 Common Workflows

### Creating a Task
1. Send POST to `/api/v1/todos` with `{"title": "My Task"}`
2. App validates the data
3. App creates it in the database
4. App returns the new task with ID

### Completing a Task
1. Send PATCH to `/api/v1/todos/1` with `{"completed": true}`
2. App updates just that field
3. `updated_at` automatically changes
4. App returns the updated task

### Viewing All Tasks
1. Send GET to `/api/v1/todos`
2. App queries the database
3. App returns all tasks

---

## 🐛 Troubleshooting For Beginners

| Issue | Solution |
|-------|----------|
| "ModuleNotFoundError" | Run `pip install -r requirements.txt` |
| "Database connection failed" | Make sure your DATABASE_URL in config.py is correct |
| "404 Not Found" | Check the URL spelling, e.g., `/api/v1/todos` not `/api/todos` |
| "Validation error" | Make sure required fields are provided, e.g., title is required |

---

## 🎯 Next Steps

Once you understand this project, you can:
1. Add user authentication (login/password)
2. Add categories/tags to todos
3. Add due dates and reminders
4. Build a web frontend with HTML/CSS/JavaScript
5. Deploy to a server

---

## 📚 Learning Resources

- **FastAPI Docs:** https://fastapi.tiangolo.com/
- **SQLAlchemy Docs:** https://docs.sqlalchemy.org/
- **Pydantic Docs:** https://docs.pydantic.dev/
- **Alembic Docs:** https://alembic.sqlalchemy.org/

---

## ✨ Summary

This Daily Habit Tracker is a **complete web application** that demonstrates core concepts like:
- ✅ Building APIs with FastAPI
- ✅ Managing databases with SQLAlchemy
- ✅ Validating data with Pydantic
- ✅ Tracking database changes with Alembic

**Great for learning full-stack development!** 🎉