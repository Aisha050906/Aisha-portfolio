import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyB0L9x_KKqz272X3cmXl0p6sltlCxwjSf8",
  authDomain: "aisha-portfolio-9e7f0.firebaseapp.com",
  databaseURL: "https://aisha-portfolio-9e7f0-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "aisha-portfolio-9e7f0",
  storageBucket: "aisha-portfolio-9e7f0.firebasestorage.app",
  messagingSenderId: "867985781425",
  appId: "1:867985781425:web:3dc44d8d88c623eca36890",
  measurementId: "G-VDJ38L1GE2"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
