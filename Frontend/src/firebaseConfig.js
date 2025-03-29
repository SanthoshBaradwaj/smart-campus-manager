
import firebase from 'firebase/compat/app';
import 'firebase/compat/database';
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCHTPcFPFHK5VKGRvFUC9k-qotZStWLCDc",
  authDomain: "smartcampus-f6fd0.firebaseapp.com",
  databaseURL: "https://smartcampus-f6fd0-default-rtdb.firebaseio.com",
  projectId: "smartcampus-f6fd0",
  storageBucket: "smartcampus-f6fd0.firebasestorage.app",
  messagingSenderId: "587006330588",
  appId: "1:587006330588:web:15d059ce33e91485a0d619",
  measurementId: "G-1NNHRZCW2T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase if not already initialized
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  
  export default firebase;