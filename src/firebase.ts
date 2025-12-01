// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBOSfhZ6q-jYkugtPSACBebCvP1_qMZh3g",
  authDomain: "smart-timetable-schedular.firebaseapp.com",
  projectId: "smart-timetable-schedular",
  storageBucket: "smart-timetable-schedular.firebasestorage.app",
  messagingSenderId: "152633812364",
  appId: "1:152633812364:web:f72836562dcbdb956aa2a9",
  measurementId: "G-4J3PTRKH8T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;