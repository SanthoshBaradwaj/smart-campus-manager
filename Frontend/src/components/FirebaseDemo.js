// Frontend/src/components/FirebaseDemo.js
import React, { useState, useEffect } from 'react';
import firebase from '../firebaseConfig';
import 'bootstrap/dist/css/bootstrap.min.css';

function FirebaseDemo() {
  const [feedback, setFeedback] = useState('');
  const [feedbackData, setFeedbackData] = useState({});

  // Listen for real-time updates from Firebase
  useEffect(() => {
    const feedbackRef = firebase.database().ref('feedbackDemo');
    feedbackRef.on('value', snapshot => {
      setFeedbackData(snapshot.val() || {});
    });
  }, []);

  const submitFeedback = () => {
    const feedbackRef = firebase.database().ref('feedbackDemo');
    feedbackRef.push({
      feedback,
      timestamp: Date.now()
    }, error => {
      if (error) {
        alert("Error submitting feedback.");
      } else {
        alert("Feedback submitted successfully!");
        setFeedback('');
      }
    });
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Firebase Demo - Real-Time Feedback</h1>
      <div className="mb-3">
        <input 
          type="text" 
          className="form-control" 
          placeholder="Enter your feedback" 
          value={feedback} 
          onChange={e => setFeedback(e.target.value)} 
        />
      </div>
      <button className="btn btn-primary mb-4" onClick={submitFeedback}>
        Submit Feedback
      </button>
      <h3>All Feedback (Real-Time Updates):</h3>
      <pre style={{ backgroundColor: "#f8f9fa", padding: "10px" }}>
        {JSON.stringify(feedbackData, null, 2)}
      </pre>
    </div>
  );
}

export default FirebaseDemo;
