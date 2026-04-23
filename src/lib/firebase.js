import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC4L5mW9AqGhJIrwKCOMpN9oUV51IUgRj4",
  authDomain: "prep-ai-9423f.firebaseapp.com",
  projectId: "prep-ai-9423f",
  storageBucket: "prep-ai-9423f.firebasestorage.app",
  messagingSenderId: "794080308344",
  appId: "1:794080308344:web:86f377ab088d4b8923918d",
  measurementId: "G-4BGP0QW4XS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export default app;
