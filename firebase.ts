import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDOnsBfk0MmRWfSQrDOwccN_DNwLaaHZgo",
  authDomain: "dv-300.firebaseapp.com",
  projectId: "dv-300",
  storageBucket: "dv-300.firebasestorage.app",
  messagingSenderId: "1048956537550",
  appId: "1:1048956537550:web:5d768fc88c6797db205e9f"
};

// Initialize Firebase
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);