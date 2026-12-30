
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAB4ve8l9hgLCwOmOybejGfxu5Yzz4qey0",
  authDomain: "wanderer-s-talent.firebaseapp.com",
  projectId: "wanderer-s-talent",
  storageBucket: "wanderer-s-talent.firebasestorage.app",
  messagingSenderId: "775074304068",
  appId: "1:775074304068:web:67f8c91dbfb0a888352c11",
  measurementId: "G-1QJC974620"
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
