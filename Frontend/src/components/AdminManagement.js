import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function AdminManagement() {
  const [student, setStudent] = useState({ name: '', email: '', department: '' });
  const [enrollment, setEnrollment] = useState({ student_id: '', course_id: '' });
  const [course, setCourse] = useState({ course_name: '', credits: '' });

  const handleAddStudent = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student)
      });
      const result = await response.json();
      if (result.success) {
        alert(`Student added with ID ${result.student_id}`);
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (error) {
      console.error("Error adding student:", error);
      alert("Error adding student.");
    }
  };

  const handleEnrollStudent = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/enrollments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enrollment)
      });
      const result = await response.json();
      if (result.success) {
        alert(`Enrollment added with ID ${result.enrollment_id}`);
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (error) {
      console.error("Error enrolling student:", error);
      alert("Error enrolling student.");
    }
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(course)
      });
      const result = await response.json();
      if (result.success) {
        alert(`Course added with ID ${result.course_id}`);
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (error) {
      console.error("Error adding course:", error);
      alert("Error adding course.");
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Admin Management</h1>

      {/* Add Student Form */}
      <div className="card mb-4 shadow">
        <div className="card-header bg-primary text-white">
          Add Student
        </div>
        <div className="card-body">
          <form onSubmit={handleAddStudent}>
            <div className="form-group mb-3">
              <label>Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter student's name"
                value={student.name}
                onChange={(e) => setStudent({ ...student, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group mb-3">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter student's email"
                value={student.email}
                onChange={(e) => setStudent({ ...student, email: e.target.value })}
                required
              />
            </div>
            <div className="form-group mb-3">
              <label>Department</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter department"
                value={student.department}
                onChange={(e) => setStudent({ ...student, department: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn btn-success btn-block">
              Add Student
            </button>
          </form>
        </div>
      </div>

      {/* Enroll Student Form */}
      <div className="card mb-4 shadow">
        <div className="card-header bg-warning text-white">
          Enroll Student in Course
        </div>
        <div className="card-body">
          <form onSubmit={handleEnrollStudent}>
            <div className="form-group mb-3">
              <label>Student ID</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter Student ID"
                value={enrollment.student_id}
                onChange={(e) => setEnrollment({ ...enrollment, student_id: e.target.value })}
                required
              />
            </div>
            <div className="form-group mb-3">
              <label>Course ID</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter Course ID"
                value={enrollment.course_id}
                onChange={(e) => setEnrollment({ ...enrollment, course_id: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-block">
              Enroll Student
            </button>
          </form>
        </div>
      </div>

      {/* Add Course Form */}
      <div className="card mb-4 shadow">
        <div className="card-header bg-info text-white">
          Add Course
        </div>
        <div className="card-body">
          <form onSubmit={handleAddCourse}>
            <div className="form-group mb-3">
              <label>Course Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter course name"
                value={course.course_name}
                onChange={(e) => setCourse({ ...course, course_name: e.target.value })}
                required
              />
            </div>
            <div className="form-group mb-3">
              <label>Credits</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter number of credits"
                value={course.credits}
                onChange={(e) => setCourse({ ...course, credits: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn btn-secondary btn-block">
              Add Course
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminManagement;
