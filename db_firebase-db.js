// Firebase Firestore handler
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBub9cAjvoRgT3aFnqJheFQta3gua_oZXI",
  authDomain: "rt01rw08-f114e.firebaseapp.com",
  projectId: "rt01rw08-f114e",
  storageBucket: "rt01rw08-f114e.firebasestorage.app",
  messagingSenderId: "266435077653",
  appId: "1:266435077653:web:e29a673a081d6c12c4901c",
  measurementId: "G-N3RWL22CJV"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc, getDocs };
