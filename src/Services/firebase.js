
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC71Wo73BFsG24-fBqkuKN2GpVQJ0Z3L84",
  authDomain: "netflix-clone-34c59.firebaseapp.com",
  projectId: "netflix-clone-34c59",
  storageBucket: "netflix-clone-34c59.firebasestorage.app",
  messagingSenderId: "938715731928",
  appId: "1:938715731928:web:752eb4083a2a26cb2584ad",
  measurementId: "G-FJE4X9GWK8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);