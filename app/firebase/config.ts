import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDoohPySC6Spg-LejR8I56VEgJfeHa6Vl0",
  authDomain: "hirewalk.firebaseapp.com",
  projectId: "hirewalk",
  storageBucket: "hirewalk.firebasestorage.app",
  messagingSenderId: "497840443063",
  appId: "1:497840443063:web:9468d2002966bf61870732",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
