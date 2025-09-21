import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBlZ5B9MFzRybQCIFQIMv8QNBJjPi5YYzY",
  authDomain: "blog-d4294.firebaseapp.com",
  projectId: "blog-d4294",
  storageBucket: "blog-d4294.firebasestorage.app",
  messagingSenderId: "786093551017",
  appId: "1:786093551017:web:0b3b82a8e6b7ef367be8b8",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

export { auth, provider, db };
