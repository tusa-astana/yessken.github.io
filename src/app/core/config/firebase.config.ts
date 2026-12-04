import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getDatabase, connectDatabaseEmulator } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyBqNbefMCTPyGYn2mKB5RI0n-GMV4vEY58',
  authDomain: 'tusa-7589f.firebaseapp.com',
  databaseURL: 'https://tusa-7589f-default-rtdb.firebaseio.com',
  projectId: 'tusa-7589f',
  storageBucket: 'tusa-7589f.firebasestorage.app',
  messagingSenderId: '73391570346',
  appId: '1:73391570346:web:988a0653a230cfdca07fd3',
  measurementId: 'G-5DY7FRG82M'
};

// Initialize Firebase
export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const database = getDatabase(firebaseApp);

// Set security rules to allow read/write for testing
// In production, update rules in Firebase console
