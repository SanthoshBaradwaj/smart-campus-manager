// Frontend/src/components/RealTimePoll.js
import React, { useState, useEffect } from 'react';
import firebase from '../firebaseConfig';
import { Bar } from 'react-chartjs-2';
import 'bootstrap/dist/css/bootstrap.min.css';

function RealTimePoll() {
  const [vote, setVote] = useState('');
  const [votesData, setVotesData] = useState({ veryWell: 0, somewhat: 0, notAtAll: 0 });
  const [alert, setAlert] = useState({ show: false, message: '', variant: '' });

  // Poll question and options with matching keys
  const pollQuestion = "How well did you understand today's session?";
  const pollOptions = {
    veryWell: "Very Well",
    somewhat: "Somewhat",
    notAtAll: "Not at all"
  };

  // Firebase reference for poll votes
  const votesRef = firebase.database().ref('pollVotes');

  // Listen for real-time changes to poll votes and aggregate them
  useEffect(() => {
    votesRef.on('value', snapshot => {
      const data = snapshot.val() || {};
      let aggregated = { veryWell: 0, somewhat: 0, notAtAll: 0 };
      Object.values(data).forEach(voteObj => {
        if (voteObj.vote in aggregated) {
          aggregated[voteObj.vote]++;
        }
      });
      setVotesData(aggregated);
    });
    return () => votesRef.off();
  }, []);

  const submitVote = () => {
    if (!vote) {
      showAlert("Please select an option.", "warning");
      return;
    }
    votesRef.push({
      vote,
      timestamp: Date.now()
    }, error => {
      if (error) {
        showAlert("Error submitting vote.", "danger");
      } else {
        showAlert("Vote submitted successfully!", "success");
        setVote('');
      }
    });
  };

  const showAlert = (message, variant = 'success') => {
    setAlert({ show: true, message, variant });
    setTimeout(() => {
      setAlert({ show: false, message: '', variant: '' });
    }, 3000);
  };

  // Configure chart data and options; using Chart.js v2 syntax
  const chartData = {
    labels: [pollOptions.veryWell, pollOptions.somewhat, pollOptions.notAtAll],
    datasets: [
      {
        label: 'Votes',
        data: [votesData.veryWell, votesData.somewhat, votesData.notAtAll],
        backgroundColor: ['#4caf50', '#ff9800', '#f44336']
      }
    ]
  };

  const chartOptions = {
    scales: {
      yAxes: [{
        ticks: {
          beginAtZero: true  // Ensure y-axis starts at 0
        }
      }]
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Real-Time Poll</h1>
      <h3 className="mb-4 text-center">{pollQuestion}</h3>

      {alert.show && (
        <div className={`alert alert-${alert.variant} alert-dismissible fade show`} role="alert">
          {alert.message}
          <button
            type="button"
            className="btn-close"
            onClick={() => setAlert({ show: false, message: '', variant: '' })}
            aria-label="Close"
          ></button>
        </div>
      )}

      <div className="card mb-4 shadow">
        <div className="card-body">
          {Object.entries(pollOptions).map(([key, text]) => (
            <div className="form-check" key={key}>
              <input
                className="form-check-input"
                type="radio"
                name="pollOptions"
                id={key}
                value={key}
                checked={vote === key}
                onChange={e => setVote(e.target.value)}
              />
              <label className="form-check-label" htmlFor={key}>
                {text}
              </label>
            </div>
          ))}
          <button className="btn btn-primary mt-3" onClick={submitVote}>
            Submit Vote
          </button>
        </div>
      </div>

      <h3 className="text-center">Live Poll Results</h3>
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}

export default RealTimePoll;
