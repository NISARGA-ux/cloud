import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyALQH24NNVw3YQqh_FkNxwNX7Na17ufGGI",
  authDomain: "lost2found-d9da0.firebaseapp.com",
  projectId: "lost2found-d9da0",
  storageBucket: "lost2found-d9da0.firebasestorage.app",
  messagingSenderId: "957190537285",
  appId: "1:957190537285:web:6bb8487d9b5b783a29e32c",
  measurementId: "G-KE0K29NPPV"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);