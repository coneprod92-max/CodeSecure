
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCziafNVs1vr9VJ-i9LsDHhZA_dI4qoPv8",
  authDomain: "code-fdf29.firebaseapp.com",
  projectId: "code-fdf29",
  storageBucket: "code-fdf29.firebasestorage.app",
  messagingSenderId: "71676317506",
  appId: "1:71676317506:web:46583ae2289b47441442db"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
