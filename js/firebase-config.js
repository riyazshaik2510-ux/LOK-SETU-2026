// js/firebase-config.js

// 1. Your Web App's Firebase configuration
// (I extracted these details from your screenshot)
const firebaseConfig = {
    apiKey: "AIzaSyBbgw9gOB63r_l8gpZ42hcHopCVRljOnmI",
  authDomain: "lok-setu-2026.firebaseapp.com",
  projectId: "lok-setu-2026",
  storageBucket: "lok-setu-2026.firebasestorage.app",
  messagingSenderId: "643113450641",
  appId: "1:643113450641:web:317e514770ad8022531330"
};

// 2. Initialize Firebase (Standard HTML Method)
// We use the global 'firebase' object because we included the script tags in HTML
if (firebase.apps.length === 0) {
    firebase.initializeApp(firebaseConfig);
}

// 3. Create the Database Reference
const db = firebase.firestore();

console.log("Firebase Connected Successfully!");