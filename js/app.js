// Fichier : js/app.js
// Configuration de base de Firebase et exportation des modules

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, collection, getDocs, getDoc, doc, setDoc, deleteDoc, onSnapshot, query, where, updateDoc } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-storage.js";

// VOS CLÉS DE CONFIGURATION FIREBASE (FINALISÉES)
const firebaseConfig = {
    apiKey: "AIzaSyAyhyQMA5iheC2uDg-xZuwQf1K_CEHJSqI", 
    authDomain: "anaelle-shop.firebaseapp.com",
    projectId: "anaelle-shop",
    storageBucket: "anaelle-shop.appspot.com",
    messagingSenderId: "418565583159",
    appId: "1:418565583159:web:28479240ef26d21afcaab2" // L'App ID que vous venez de fournir
};

// Initialisation de Firebase
const app = initializeApp(firebaseConfig);

// Initialisation des services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Exportation des services initialisés
export { app, auth, db, storage };

// Exportation des fonctions des SDK pour les autres modules
export { signInWithEmailAndPassword, signOut, onAuthStateChanged };
export { collection, getDocs, getDoc, doc, setDoc, deleteDoc, onSnapshot, query, where, updateDoc };
export { ref, uploadBytes, getDownloadURL };