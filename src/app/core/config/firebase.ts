import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getMessaging, isSupported } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: 'AIzaSyBqNbefMCTPyGYn2mKB5RI0n-GMV4vEY58',
  authDomain: 'tusa-7589f.firebaseapp.com',
  databaseURL: 'https://tusa-7589f-default-rtdb.firebaseio.com',
  projectId: 'tusa-7589f',
  storageBucket: 'tusa-7589f.firebasestorage.app',
  messagingSenderId: '73391570346',
  appId: '1:73391570346:web:988a0653a230cfdca07fd3',
};

export const firebaseApp = initializeApp(firebaseConfig);
export const firebaseDb = getDatabase(firebaseApp);

// Firebase Cloud Messaging (only in supported browsers)
export let firebaseMessaging: any = null;
if (typeof window !== 'undefined') {
  isSupported().then(supported => {
    if (supported) {
      firebaseMessaging = getMessaging(firebaseApp);
    }
  }).catch(() => {
    // Messaging not supported
  });
}
