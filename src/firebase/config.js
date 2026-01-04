import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCHcnw_uFlXWfRUEiLUg1s0Or0VYFOHUQo",
  authDomain: "rifa-c6157.firebaseapp.com",
  projectId: "rifa-c6157",
  storageBucket: "rifa-c6157.firebasestorage.app",
  messagingSenderId: "710065231810",
  appId: "1:710065231810:web:5fd82fd88444a5425fe85b",
  measurementId: "G-85M10MT61Q"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
