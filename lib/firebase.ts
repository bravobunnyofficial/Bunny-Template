import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // ✅ add

const firebaseConfig = {
  apiKey: "AIzaSyA0VJwRTgv9yZVDF4ovcy1a8_Q6ReoENFc",
  authDomain: "ankush-market.firebaseapp.com",
  projectId: "ankush-market",
  storageBucket: "ankush-market.firebasestorage.app",
  messagingSenderId: "201039029930",
  appId: "1:201039029930:web:c41e72a0c56650b4ac52d3"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); // ✅ add