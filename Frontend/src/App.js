// Frontend/src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import NavBar from './components/NavBar';

// your components
import StudentPortal from './components/StudentPortal';
import AdminDashboard from './components/AdminDashboard';
import AdminManagement from './components/AdminManagement';
import AdminRecords from './components/AdminRecords';
import FirebaseDemo from './components/FirebaseDemo';
import RealTimePoll from './components/RealTimePoll';
import GooglePollResults from './components/GooglePollResults';
import SignupForm from './components/SignupForm';

function App() {
  return (
    <Router>
      <NavBar />
      <Switch>
        <Route path="/signup" component={SignupForm} />
        <Route path="/admin/manage" component={AdminManagement} />
        <Route path="/admin/records" component={AdminRecords} />
        <Route path="/admin" component={AdminDashboard} />
        <Route path="/firebase-demo" component={FirebaseDemo} />
        <Route path="/poll" component={RealTimePoll} />
        <Route path="/form-results" component={GooglePollResults} />
        <Route path="/" component={StudentPortal} />
      </Switch>
    </Router>
  );
}

export default App;
