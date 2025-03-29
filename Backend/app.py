from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import psycopg2
from config import DATABASE_URL
import os

app = Flask(__name__, static_folder='../Frontend/build', static_url_path='')
CORS(app)

def get_db_connection():
    conn = psycopg2.connect(DATABASE_URL)
    return conn

@app.route('/api/attendance', methods=['GET', 'POST'])
def attendance():
    if request.method == 'GET':
        try:
            conn = get_db_connection()
            cur = conn.cursor()
            cur.execute("""
                SELECT a.attendance_id, a.student_id, s.name AS student_name, a.course_id, a.attendance_date, a.status
                FROM attendance a
                JOIN students s ON a.student_id = s.student_id
                ORDER BY a.attendance_date DESC
            """)
            columns = [desc[0] for desc in cur.description]
            rows = [dict(zip(columns, row)) for row in cur.fetchall()]
            cur.close()
            conn.close()
            return jsonify({"success": True, "attendance": rows}), 200
        except Exception as e:
            return jsonify({"success": False, "error": str(e)}), 500

    elif request.method == 'POST':
        data = request.get_json()
        student_id = data.get('student_id')
        course_id = data.get('course_id')
        status = data.get('status')
        try:
            conn = get_db_connection()
            cur = conn.cursor()
            cur.execute("SELECT add_attendance(%s, %s, %s)", (student_id, course_id, status))
            conn.commit()
            cur.close()
            conn.close()
            return jsonify({"success": True, "message": "Attendance marked successfully"}), 200
        except Exception as e:
            return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/students', methods=['POST'])
def add_student():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    department = data.get('department')
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO students (name, email, department) VALUES (%s, %s, %s) RETURNING student_id",
            (name, email, department)
        )
        new_student_id = cur.fetchone()[0]
        conn.commit()
        cur.close()
        conn.close()
        return jsonify({"success": True, "student_id": new_student_id}), 200
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/enrollments', methods=['POST'])
def add_enrollment():
    data = request.get_json()
    student_id = data.get('student_id')
    course_id = data.get('course_id')
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO enrollments (student_id, course_id, enrollment_date) VALUES (%s, %s, CURRENT_DATE) RETURNING enrollment_id",
            (student_id, course_id)
        )
        new_enrollment_id = cur.fetchone()[0]
        conn.commit()
        cur.close()
        conn.close()
        return jsonify({"success": True, "enrollment_id": new_enrollment_id}), 200
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/enrollments', methods=['GET'])
def get_enrollments():
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("SELECT * FROM enrollments ORDER BY enrollment_date DESC")
        columns = [desc[0] for desc in cur.description]
        rows = [dict(zip(columns, row)) for row in cur.fetchall()]
        cur.close()
        conn.close()
        return jsonify({"success": True, "enrollments": rows}), 200
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


# New Courses endpoint to add and fetch courses
@app.route('/api/courses', methods=['GET', 'POST'])
def courses():
    if request.method == 'GET':
        try:
            conn = get_db_connection()
            cur = conn.cursor()
            cur.execute("SELECT * FROM courses ORDER BY course_id")
            columns = [desc[0] for desc in cur.description]
            rows = [dict(zip(columns, row)) for row in cur.fetchall()]
            cur.close()
            conn.close()
            return jsonify({"success": True, "courses": rows}), 200
        except Exception as e:
            return jsonify({"success": False, "error": str(e)}), 500
    elif request.method == 'POST':
        data = request.get_json()
        course_name = data.get('course_name')
        credits = data.get('credits')
        try:
            conn = get_db_connection()
            cur = conn.cursor()
            cur.execute("INSERT INTO courses (course_name, credits) VALUES (%s, %s) RETURNING course_id",
                        (course_name, credits))
            new_course_id = cur.fetchone()[0]
            conn.commit()
            cur.close()
            conn.close()
            return jsonify({"success": True, "course_id": new_course_id}), 200
        except Exception as e:
            return jsonify({"success": False, "error": str(e)}), 500

# Serve React app if built
@app.route('/')
def serve():
    return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    app.run(debug=True, port=port)
