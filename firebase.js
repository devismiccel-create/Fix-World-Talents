
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAWcE3GivdITCEsv8QtKweGzgj3PJ9T3fg",
  authDomain: "smart-wanderer-d4aec.firebaseapp.com",
  databaseURL: "https://smart-wanderer-d4aec-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smart-wanderer-d4aec",
  storageBucket: "smart-wanderer-d4aec.firebasestorage.app",
  messagingSenderId: "152459421312",
  appId: "1:152459421312:web:0de0600ccce9a86c92e865",
  measurementId: "G-N80BXBRKW4"
};

const firebaseConfigured = true;

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export {
  app,
  auth,
  db,
  firebaseConfigured,
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously
};
