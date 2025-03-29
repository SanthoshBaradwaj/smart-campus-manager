// Frontend/src/components/GooglePollResults.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import firebase from '../firebaseConfig';
import 'bootstrap/dist/css/bootstrap.min.css';

function GooglePollResults() {
  const [pollResults, setPollResults] = useState([]);
  const [modelCounts, setModelCounts] = useState({});
  const [techCounts, setTechCounts] = useState({});
  const sheetBestUrl = 'https://api.sheetbest.com/sheets/72ef3936-22a2-4405-a6d7-a80ae3bf45fc'; // Replace with your actual URL

  // Define the exact keys as they appear in your sheet
  const modelKey = "Which AI model do you like the most? ";
  const techKey = "Which AI technology do you want to explore the most?\" ";

  // Function to fetch poll data from the sheet.best API, aggregate counts, and update Firebase
  const fetchPollResults = async () => {
    try {
      const response = await axios.get(sheetBestUrl);
      const results = response.data; // Array of response objects
      setPollResults(results);

      // Aggregate counts for each answer
      const aggregatedModel = {};
      const aggregatedTech = {};

      results.forEach(item => {
        const modelAnswer = item[modelKey];
        const techAnswer = item[techKey];
        if (modelAnswer) {
          aggregatedModel[modelAnswer] = (aggregatedModel[modelAnswer] || 0) + 1;
        }
        if (techAnswer) {
          aggregatedTech[techAnswer] = (aggregatedTech[techAnswer] || 0) + 1;
        }
      });

      setModelCounts(aggregatedModel);
      setTechCounts(aggregatedTech);

      // Update Firebase with aggregated results
      firebase.database().ref('aggregatedPollResults').set({
        modelCounts: aggregatedModel,
        techCounts: aggregatedTech,
        lastUpdated: Date.now()
      });
    } catch (error) {
      console.error('Error fetching poll results:', error);
    }
  };

  useEffect(() => {
    fetchPollResults();
    // Refresh every 10 seconds for real-time updates
    const intervalId = setInterval(fetchPollResults, 10000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Google Form Poll Results</h1>
      <div className="row">
        {/* Aggregated results for the AI model question */}
        <div className="col-md-6">
          <h3>{modelKey.trim()}</h3>
          {Object.keys(modelCounts).length > 0 ? (
            <table className="table table-bordered table-striped">
              <thead className="thead-dark">
                <tr>
                  <th>Response</th>
                  <th>Count</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(modelCounts).map(([answer, count]) => (
                  <tr key={answer}>
                    <td>{answer}</td>
                    <td>{count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-center">No responses yet.</p>
          )}
        </div>

        {/* Aggregated results for the AI technology question */}
        <div className="col-md-6">
          <h3>{techKey.trim()}</h3>
          {Object.keys(techCounts).length > 0 ? (
            <table className="table table-bordered table-striped">
              <thead className="thead-dark">
                <tr>
                  <th>Response</th>
                  <th>Count</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(techCounts).map(([answer, count]) => (
                  <tr key={answer}>
                    <td>{answer}</td>
                    <td>{count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-center">No responses yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default GooglePollResults;
