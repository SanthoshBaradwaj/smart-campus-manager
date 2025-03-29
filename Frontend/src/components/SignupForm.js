// Frontend/src/components/SignupForm.js
import React, { useState } from 'react';
import AWS from 'aws-sdk';
import bcrypt from 'bcryptjs';
import 'bootstrap/dist/css/bootstrap.min.css';

// Configure AWS SDK using environment variables
AWS.config.update({
  region: process.env.REACT_APP_AWS_REGION,
  accessKeyId: process.env.REACT_APP_AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.REACT_APP_AWS_SECRET_ACCESS_KEY,
});

// Create a DynamoDB DocumentClient instance
const docClient = new AWS.DynamoDB.DocumentClient();
const tableName = "Sessions";

// Function to add a session (signup details) to DynamoDB
function addSession(sessionId, studentId, name, email, hashedPassword) {
  const params = {
    TableName: tableName,
    Item: {
      SessionId: sessionId,
      StudentId: studentId,
      Name: name,
      Email: email,
      Password: hashedPassword, // Store the hashed password
      CreatedAt: new Date().toISOString()
    }
  };
  return docClient.put(params).promise();
}

// Function to check if a session with the given email already exists
function checkEmailExists(email) {
  const params = {
    TableName: tableName,
    FilterExpression: 'Email = :email',
    ExpressionAttributeValues: { ':email': email }
  };
  return docClient.scan(params).promise();
}

function SignupForm() {
  const [studentId, setStudentId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!studentId || !name || !email || !password) {
      setMessage("Please fill in all fields.");
      return;
    }
    try {
      // Check if a session with the same email already exists
      const scanResult = await checkEmailExists(email);
      if (scanResult.Items && scanResult.Items.length > 0) {
        setMessage("An account with this email already exists.");
        return;
      }

      // Hash the password with a salt (using 10 rounds)
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      // Auto-generate session ID using the current timestamp
      const sessionId = `session-${Date.now()}`;

      // Add session (signup details) to DynamoDB
      await addSession(sessionId, studentId, name, email, hashedPassword);
      setMessage("Signup successful! Session created.");

      // Clear form fields
      setStudentId('');
      setName('');
      setEmail('');
      setPassword('');
    } catch (err) {
      console.error('Error during signup:', err);
      setMessage("Error during signup: " + err.message);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Signup</h1>
      {message && (
        <div className="alert alert-info" role="alert">
          {message}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Student ID</label>
          <input 
            type="text" 
            className="form-control" 
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="Enter your student ID" 
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input 
            type="text" 
            className="form-control" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name" 
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input 
            type="email" 
            className="form-control" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email" 
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input 
            type="password" 
            className="form-control" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter a password" 
          />
        </div>
        <button type="submit" className="btn btn-primary">Signup</button>
      </form>
    </div>
  );
}

export default SignupForm;
