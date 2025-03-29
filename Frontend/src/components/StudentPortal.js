import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function StudentPortal() {
  const [attendance, setAttendance] = useState({ student_id: '', course_id: '', status: 'present' });
  const [feedback, setFeedback] = useState({ course_id: '', student_id: '', rating: '', comment: '' });
  const [courses, setCourses] = useState([]);

  // Fetch courses to populate the dropdown
  const fetchCourses = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/courses');
      const result = await response.json();
      if (result.success) {
        setCourses(result.courses);
      } else {
        alert("Error fetching courses: " + result.error, "danger");
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
      // Check if error message indicates missing table
      if (
        error.message.toLowerCase().includes("relation") &&
        (error.message.toLowerCase().includes("does not exist") ||
          error.message.toLowerCase().includes("doesn't exist"))
      ) {
        alert("Database table is not present.", "danger");
      } else {
        alert("Error fetching courses: " + error.message, "danger");
      }
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleAttendanceSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attendance)
      });
      const result = await response.json();
      alert(result.message || result.error);
    } catch (error) {
      console.error("Error submitting attendance:", error);
    }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    // For now, simulate feedback submission (integrate Firebase later)
    alert("Feedback submitted! (This is a simulation.)");
    setFeedback({ course_id: '', student_id: '', rating: '', comment: '' });
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Smart Campus Student Portal</h1>
      <div className="row">
        {/* Attendance Form */}
        <div className="col-md-6">
          <div className="card mb-4 shadow">
            <div className="card-header bg-primary text-white">
              Mark Attendance
            </div>
            <div className="card-body">
              <form onSubmit={handleAttendanceSubmit}>
                <div className="form-group mb-3">
                  <label>Student ID</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Enter Student ID"
                    value={attendance.student_id}
                    onChange={e => setAttendance({ ...attendance, student_id: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group mb-3">
                  <label>Course</label>
                  <select
                    className="form-control"
                    value={attendance.course_id}
                    onChange={e => setAttendance({ ...attendance, course_id: e.target.value })}
                    required
                  >
                    <option value="">Select Course</option>
                    {courses.map(course => (
                      <option key={course.course_id} value={course.course_id}>
                        {course.course_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group mb-3">
                  <label>Status</label>
                  <select
                    className="form-control"
                    value={attendance.status}
                    onChange={e => setAttendance({ ...attendance, status: e.target.value })}
                  >
                    <option value="present">Present</option>
                    <option value="absent">Absent</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-success btn-block">
                  Submit Attendance
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Feedback Form */}
        <div className="col-md-6">
          <div className="card mb-4 shadow">
            <div className="card-header bg-success text-white">
              Submit Feedback
            </div>
            <div className="card-body">
              <form onSubmit={handleFeedbackSubmit}>
                <div className="form-group mb-3">
                  <label>Course</label>
                  <select
                    className="form-control"
                    value={feedback.course_id}
                    onChange={e => setFeedback({ ...feedback, course_id: e.target.value })}
                    required
                  >
                    <option value="">Select Course</option>
                    {courses.map(course => (
                      <option key={course.course_id} value={course.course_id}>
                        {course.course_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group mb-3">
                  <label>Student ID</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Enter Student ID"
                    value={feedback.student_id}
                    onChange={e => setFeedback({ ...feedback, student_id: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group mb-3">
                  <label>Rating (1-5)</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Enter Rating"
                    value={feedback.rating}
                    onChange={e => setFeedback({ ...feedback, rating: e.target.value })}
                    required
                    min="1"
                    max="5"
                  />
                </div>
                <div className="form-group mb-3">
                  <label>Comment</label>
                  <textarea
                    className="form-control"
                    placeholder="Enter your comment"
                    value={feedback.comment}
                    onChange={e => setFeedback({ ...feedback, comment: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-block">
                  Submit Feedback
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Note: Attendance records are now only displayed in the Admin Dashboard */}
    </div>
  );
}

export default StudentPortal;
