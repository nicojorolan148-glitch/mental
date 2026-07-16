// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
    getAuth,
    setPersistence,
    browserLocalPersistence,
    browserSessionPersistence
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// Your Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyBiMV4AJjzfusEwRdO28MtB8vCmCl1vxs4",
    authDomain: "web-based-mental.firebaseapp.com",
    projectId: "web-based-mental",
    storageBucket: "web-based-mental.firebasestorage.app",
    messagingSenderId: "375743037768",
    appId: "1:375743037768:web:67ae28a9c96d9b7e6ab37d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Services
const auth = getAuth(app);
const db = getFirestore(app);

// Export
export {
    auth,
    db,
    setPersistence,
    browserLocalPersistence,
    browserSessionPersistence
};

console.log("✅ Firebase Connected Successfully!");