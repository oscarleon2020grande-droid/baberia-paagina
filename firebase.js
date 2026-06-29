import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCYbkStDq5S0XXgo4JMUYEQJjjkZonZpnY",
  authDomain: "barberia0.firebaseapp.com",
  projectId: "barberia0",
  storageBucket: "barberia0.firebasestorage.app",
  messagingSenderId: "128903884707",
  appId: "1:128903884707:web:62a83784280e658e96b416",
  measurementId: "G-JGLJHZKBS0"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);