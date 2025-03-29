import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function AdminDashboard() {
  const [attendanceData, setAttendanceData] = useState([]);

  // Function to fetch attendance data from the backend API
  const fetchAttendanceData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/attendance');
      const result = await response.json();
      if (result.success) {
        setAttendanceData(result.attendance);
      } else {
        alert("Error fetching data: " + result.error);
      }
    } catch (error) {
      console.error("Error fetching attendance data:", error);
    }
  };

  useEffect(() => {
    fetchAttendanceData();
  }, []);

  // Get a list of student names who are marked as "present"
  const presentStudents = attendanceData
    .filter(record => record.status.toLowerCase() === 'present')
    .map(record => record.student_name)
    .join(", ");

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Admin Dashboard</h1>
      
      {/* Grafana Dashboard Link */}
      <div className="mb-4">
        <a
          href="http://your-grafana-dashboard-url"  // Replace with your actual Grafana URL
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-warning btn-block"
        >
          View Grafana Dashboard
        </a>
      </div>

      {/* Attendance Table Card */}
      <div className="card mb-4 shadow">
        <div className="card-header bg-info text-white">
          Attendance Records
        </div>
        <div className="card-body">
          <button className="btn btn-secondary mb-3" onClick={fetchAttendanceData}>
            Refresh Data
          </button>
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="thead-light">
                <tr>
                  <th>Student Name</th>
                  <th>Student ID</th>
                  <th>Course ID</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendanceData && attendanceData.length > 0 ? (
                  attendanceData.map((record, index) => (
                    <tr key={record.attendance_id || index}>
                      <td>{record.student_name}</td>
                      <td>{record.student_id}</td>
                      <td>{record.course_id}</td>
                      <td>{record.attendance_date}</td>
                      <td>{record.status}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center">
                      No records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Summary Statistics Card */}
      <div className="card shadow">
        <div className="card-header bg-success text-white">
          Summary Statistics
        </div>
        <div className="card-body">
          <p>Total Attendance Records: {attendanceData.length}</p>
          <p>
            Students Present: {presentStudents ? presentStudents : "None"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
