import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {getAuth} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBjcwgGUrwCaCiFeD5gBIKR7lxDZKfmxVk",
  authDomain: "shopping-e428c.firebaseapp.com",
  projectId: "shopping-e428c",
  storageBucket: "shopping-e428c.firebasestorage.app",
  messagingSenderId: "1064879363022",
  appId: "1:1064879363022:web:7a27c461c2f32da501519f",
  measurementId: "G-Z11QDPGBXD"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // Export the auth instance for use in other parts of your app
export const db = getFirestore(app); // Export the Firestore database instance for use in other parts of your app
