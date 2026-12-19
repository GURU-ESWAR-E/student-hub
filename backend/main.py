from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from psycopg2.extras import RealDictCursor
import psycopg2.errors

from database import get_connection

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class Student(BaseModel):
    name: str
    department: str
    roll_no: str

@app.get("/")
def home():
    return {"message": "Student Hub API is running"}

@app.post("/students")
def add_student(student: Student):
    db = get_connection()
    cursor = db.cursor()
    try:
        cursor.execute(
            "INSERT INTO students (roll_no, name, department) VALUES (%s, %s, %s)",
            (student.roll_no, student.name, student.department),
        )
        db.commit()
        return {"message": "Student added successfully!"}
    except psycopg2.errors.UniqueViolation:
        db.rollback()
        raise HTTPException(status_code=409, detail="Roll number already exists!")
    finally:
        cursor.close()
        db.close()

@app.get("/students/{roll_no}")
def search_student(roll_no: str):
    db = get_connection()
    cursor = db.cursor(cursor_factory=RealDictCursor)
    try:
        cursor.execute("SELECT * FROM students WHERE roll_no = %s", (roll_no,))
        student = cursor.fetchone()
    finally:
        cursor.close()
        db.close()

    if student is None:
        raise HTTPException(status_code=404, detail="Student not found!")
    return student