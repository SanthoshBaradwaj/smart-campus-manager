// AdminRecords.js
import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function AdminRecords() {
  const [enrollments, setEnrollments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [alert, setAlert] = useState({ show: false, message: '', variant: '' });

  // Function to fetch enrollments from backend
  const fetchEnrollments = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/enrollments');
      const result = await response.json();
      if (result.success) {
        setEnrollments(result.enrollments);
      } else {
        showAlert(result.error, 'danger');
      }
    } catch (error) {
      showAlert('Error fetching enrollments', 'danger');
      console.error(error);
    }
  };

  // Function to fetch courses from backend
  const fetchCourses = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/courses');
      const result = await response.json();
      if (result.success) {
        setCourses(result.courses);
      } else {
        showAlert(result.error, 'danger');
      }
    } catch (error) {
      showAlert('Error fetching courses', 'danger');
      console.error(error);
    }
  };

  // Function to show Bootstrap alerts
  const showAlert = (message, variant = 'success') => {
    setAlert({ show: true, message, variant });
    setTimeout(() => {
      setAlert({ show: false, message: '', variant: '' });
    }, 4000);
  };

  useEffect(() => {
    fetchEnrollments();
    fetchCourses();
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Admin Records</h1>
      
      {alert.show && (
        <div className={`alert alert-${alert.variant} alert-dismissible fade show`} role="alert">
          {alert.message}
          <button type="button" className="btn-close" onClick={() => setAlert({ show: false, message: '', variant: '' })} aria-label="Close"></button>
        </div>
      )}

      <div className="row">
        {/* Enrollments Table */}
        <div className="col-md-6">
          <div className="card shadow mb-4">
            <div className="card-header bg-warning text-white">
              Enrollment Records
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-bordered table-hover">
                  <thead className="thead-light">
                    <tr>
                      <th>Enrollment ID</th>
                      <th>Student ID</th>
                      <th>Course ID</th>
                      <th>Enrollment Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrollments.length > 0 ? (
                      enrollments.map((enroll, index) => (
                        <tr key={enroll.enrollment_id || index}>
                          <td>{enroll.enrollment_id}</td>
                          <td>{enroll.student_id}</td>
                          <td>{enroll.course_id}</td>
                          <td>{enroll.enrollment_date}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center">No enrollments found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Courses Table */}
        <div className="col-md-6">
          <div className="card shadow mb-4">
            <div className="card-header bg-info text-white">
              Courses
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-bordered table-hover">
                  <thead className="thead-light">
                    <tr>
                      <th>Course ID</th>
                      <th>Course Name</th>
                      <th>Credits</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.length > 0 ? (
                      courses.map((course, index) => (
                        <tr key={course.course_id || index}>
                          <td>{course.course_id}</td>
                          <td>{course.course_name}</td>
                          <td>{course.credits}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="text-center">No courses found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button className="btn btn-primary" onClick={() => { fetchEnrollments(); fetchCourses(); }}>
        Refresh Records
      </button>
    </div>
  );
}

export default AdminRecords;
