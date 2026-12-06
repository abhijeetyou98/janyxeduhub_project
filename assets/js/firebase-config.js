/**
 * Shared Firebase Modular Web SDK initialization for JANYX EDU HUB.
 * Uses CDN ES modules so the static site works cleanly with zero build step.
 */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';

export const firebaseConfig = {
  apiKey: 'AIzaSyCeJorrTzIv4TqPJ5WacMjCOQ-SsGscrJk',
  authDomain: 'janyx-edu-hub.firebaseapp.com',
  projectId: 'janyx-edu-hub',
  storageBucket: 'janyx-edu-hub.firebasestorage.app',
  messagingSenderId: '36086018368',
  appId: '1:36086018368:web:ee5cf36973701abca98aa5'
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
