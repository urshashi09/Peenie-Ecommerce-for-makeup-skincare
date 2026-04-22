// src/firebase/config.js
import { initializeApp } from 'firebase/app';
import { 
    getAuth, 
    GoogleAuthProvider, 
    FacebookAuthProvider,
    browserLocalPersistence,
    setPersistence
} from 'firebase/auth';

const firebaseConfig = {
    apiKey: "AIzaSyDwvSLDMeqYkEkBc4CZqlFFxGjI0Cor-sc",
    authDomain: "peenie-react.firebaseapp.com",
    projectId: "peenie-react",
    storageBucket: "peenie-react.firebasestorage.app",
    messagingSenderId: "750168554062",
    appId: "1:750168554062:web:a30b2324281488f904e11f",
    measurementId: "G-FD2JZE1GLR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth only - No Firestore!
export const auth = getAuth(app);

// Set persistence
setPersistence(auth, browserLocalPersistence).catch((error) => {
    console.error("Auth persistence error:", error);
});

// Auth providers
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
    prompt: 'select_account'
});

export const facebookProvider = new FacebookAuthProvider();

export default app;