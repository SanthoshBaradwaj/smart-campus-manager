// dynamodb-demo/dynamodbDemo.js

// If using environment variables, uncomment the following line and install dotenv:
// require('dotenv').config();
require('dotenv').config();
const AWS = require('aws-sdk');

// Update the region and credentials. For demo purposes, you can include them directly,
// or use environment variables (process.env.AWS_ACCESS_KEY_ID, etc.)
AWS.config.update({
  region: process.env.AWS_REGION ,
  accessKeyId: process.env.AWS_ACCESS_KEY_ID ,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY 
});

// Create a DynamoDB DocumentClient
const docClient = new AWS.DynamoDB.DocumentClient();

const tableName = "Sessions";

// Function to add a session
function addSession(sessionId, studentId, name, dummy) {
  const params = {
    TableName: tableName,
    Item: {
      SessionId: sessionId,
      StudentId: studentId,
      Name: name,
      Random: dummy,
      CreatedAt: new Date().toISOString()
    }
  };

  return docClient.put(params).promise();
}

// Function to get a session by SessionId
function getSession(sessionId) {
  const params = {
    TableName: tableName,
    Key: {
      SessionId: sessionId
    }
  };

  return docClient.get(params).promise();
}

// Test the functions
async function testSession() {
  try {
    // Insert a session
    await addSession('12345', '1', 'Alice', 'VIT 101');
    console.log('Session added successfully.');

    // Retrieve the session
    const data = await getSession('12345');
    console.log('Retrieved session:', data.Item);
  } catch (err) {
    console.error('Error:', err);
  }
}

testSession();
