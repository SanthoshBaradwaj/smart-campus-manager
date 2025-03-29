# Smart Campus Manager

This project demonstrates an end-to-end application using React for the front end, Flask (Python) for the backend, PostgreSQL and Firebase for time data storage, cloud deployment (AWS/GCP) for NoSQL databases.

## Setup Instructions

1. **SQL Setup:**
   - Create your PostgreSQL database.
   - Run the scripts in `SQL/schema.sql` and `SQL/advanced.sql`.

2. **Firebase Setup:**
   - Follow the instructions in `NoSQL/firebase_setup.txt` to configure Firebase.
   - Update Firebase configuration in the front-end JS files if needed.

3. **Backend Setup:**
   - In the `Backend/` folder, create a `.env` file with your database credentials.
   - Run `pip install -r requirements.txt` to install dependencies.
   - Start the Flask server with `python app.py`.

4. **Frontend Setup:**
   - In the `Frontend/` folder, run `npm install` to install dependencies.
   - Start the React app with `npm start`.

5. **Grafana:**
   - Deploy your PostgreSQL database on AWS RDS or GCP Cloud SQL.
   - Connect Grafana to your PostgreSQL instance and create dashboards.
   - Share the Grafana dashboard URL in the Admin Dashboard component.

## License
MIT

Here's a structured breakdown explaining every file you've created, along with clear details on each query, component, functionality, and the overall flow. This will serve as your **1.5-hour talk track** for your presentation on **The Synergy of Databases and Cloud: Powering Modern Applications**.

---

## 📂 **Overall Application Structure**

Your application (`SmartCampusManager`) is divided into two parts:

- **Frontend (React.js)**  
- **Backend (Python Flask)** with PostgreSQL (Relational)  
- **Cloud-based NoSQL Integrations** (Firebase Realtime DB, DynamoDB)

---

## 🔷 **Backend Files (SQL)**

### 📌 `schema.sql`
This file defines the relational database schema:

```sql
CREATE TABLE IF NOT EXISTS students (
  student_id SERIAL PRIMARY KEY, -- Auto-increment unique ID
  name VARCHAR(100) NOT NULL, -- Student's full name
  email VARCHAR(100) UNIQUE NOT NULL, -- Unique email to prevent duplicates
  department VARCHAR(50) -- Student's department
);

CREATE TABLE IF NOT EXISTS courses (
  course_id SERIAL PRIMARY KEY, -- Auto-increment course ID
  course_name VARCHAR(100) NOT NULL, -- Course name
  credits INT -- Course credits
);

CREATE TABLE IF NOT EXISTS enrollments (
  enrollment_id SERIAL PRIMARY KEY, -- Enrollment record ID
  student_id INT REFERENCES students(student_id), -- Foreign key to students
  course_id INT REFERENCES courses(course_id), -- Foreign key to courses
  enrollment_date DATE DEFAULT CURRENT_TIMESTAMP -- Timestamp enrollment
);

CREATE TABLE IF NOT EXISTS attendance (
  attendance_id SERIAL PRIMARY KEY, -- Attendance record ID
  student_id INT REFERENCES students(student_id), -- Student attending
  course_id INT REFERENCES courses(course_id), -- Course attended
  attendance_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Attendance timestamp
  status VARCHAR(10) -- Status ('Present'/'Absent')
);
```

**Explanation:**  
- Clearly structured schema ensuring data integrity via foreign keys.
- Timestamp fields record entries automatically.

---

### 📌 `advanced.sql`
Advanced database concepts: triggers and stored procedures.

**Stored Procedure (`add_attendance`):**  
- Checks student enrollment before marking attendance.
- Avoids duplicate entries for same-day attendance.

**Trigger (`attendance_trigger`):**  
- Automatically logs changes (update/delete) to `attendance_log`.

---

## 🟩 **Frontend (React.js)**

### 📌 `SignupForm.js`

**Description:**  
- Provides a signup form.
- Automatically generates session IDs.
- Hashes passwords securely (bcrypt).
- Checks for duplicate emails before adding data to AWS DynamoDB.

**Concepts:**  
- DynamoDB integration (NoSQL Cloud DB)
- Secure password hashing
- Duplicate prevention logic

---

### 📌 `firebaseConfig.js`

**Description:**  
Firebase initialization and connection details.

**Concepts:**  
- Real-time NoSQL integration (Firebase Realtime Database & Firestore)

---

### 📌 `RealTimePoll.js`

**Description:**  
- Real-time poll component (session understanding).
- Uses Firebase Realtime Database to store votes.
- Visualizes results with live updates.

**Concepts:**  
- Real-time data handling and visualization (Firebase)
- User interaction in real-time (NoSQL)

---

### 📌 `GooglePollResults.js`

**Description:**  
- Fetches Google Forms responses via Sheet.best API.
- Shows summarized poll results.

**Concepts:**  
- External API integration (Google Sheets via Sheet.best)
- Cloud-based data aggregation

---

### 📌 `Announcements.js` *(not included in demo, optional explanation)*

**Description:**  
- Intended for real-time announcements via Firestore (Firebase alternative).
- Real-time listener for data changes.

**Concepts:**  
- Advanced querying and indexing in Firestore (compared to Firebase Realtime DB).

---

### 📌 `Neo4jDemo.js`

**Description:**  
- Connects to Neo4j Aura (cloud graph DB).
- Queries relationships between students and courses.

**Concepts:**  
- Graph databases and relationship visualization (Neo4j Aura)
- Complex relational querying beyond SQL capabilities

---

### 📌 `NavBar.js`

**Description:**  
- Sidebar navigation with route links.
- Signup/Login button functionality for UX flow.

---

## ☁️ **Cloud Database Components**

### 🔸 **Firebase Realtime DB**
- Real-time data visualization and polling.

### 🔸 **AWS DynamoDB**
- Session management and fast key-value storage.

### 🔸 **Google Sheets API (Sheet.best)**
- Real-time polling results fetched from a Google Form.

### 🔸 **Neo4j Aura (Graph DB)**
- Complex relationship visualizations.

---

## 🔄 **Complete Application Flow (End-to-End)**

1. **Signup Flow:**
   - User signs up (frontend form).
   - Data hashed and validated, sent to DynamoDB (NoSQL cloud).

2. **Admin Dashboard:**
   - Admin manages students, courses, enrollments (stored in PostgreSQL relational DB).
   - Enrollment uses relational constraints and stored procedures for integrity.

3. **Student Portal:**
   - Mark attendance or submit feedback (PostgreSQL, triggers/stored procedures).
   - Real-time poll votes stored in Firebase (NoSQL) shown visually in UI.

4. **Real-Time Data & Polling:**
   - Google Form data aggregated and displayed from Google Sheets.
   - Real-time Firebase updates shown instantly.
