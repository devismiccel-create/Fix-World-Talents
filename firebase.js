
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
  getAuth,
  signInAnonymously,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAB4ve8l9hgLCwOmOybejGfxu5Yzz4qey0",
  authDomain: "wanderer-s-talent.firebaseapp.com",
  projectId: "wanderer-s-talent",
  storageBucket: "wanderer-s-talent.firebasestorage.app",
  messagingSenderId: "775074304068",
  appId: "1:775074304068:web:67f8c91dbfb0a888352c11",
  measurementId: "G-1QJC974620"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Authentication
const auth = getAuth(app);

// Firestore
const db = getFirestore(app);

// Google Provider
const googleProvider = new GoogleAuthProvider();

// Login Anonymous
async function loginAnonymous() {
  return await signInAnonymously(auth);
}

// Login Google
async function loginGoogle() {
  return await signInWithPopup(auth, googleProvider);
}

// Logout
async function logout() {
  return await signOut(auth);
}

// Auth Listener
function watchAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

export {
  app,
  auth,
  db,
  googleProvider,
  loginAnonymous,
  loginGoogle,
  logout,
  watchAuth,
  doc,
  setDoc,
  getDoc,
  serverTimestamp
};

