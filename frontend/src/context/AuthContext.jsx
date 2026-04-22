// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import { 
    auth, 
    googleProvider, 
    facebookProvider
} from '../firebase/config';
import { api, syncUserWithBackend } from '../services/api';
import {
    signInWithPopup,
    signOut,
    onAuthStateChanged,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile
} from 'firebase/auth';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [userData, setUserData] = useState(null);

    const loadUserData = async (user) => {
        if (!user) return null;
        try {
            const data = await api.getUserData(user.uid);
            setUserData(data);
            return data;
        } catch (error) {
            console.error('Error loading user data:', error);
            return null;
        }
    };

    const signUp = async (email, password, name) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(userCredential.user, { displayName: name });
            
            // Sync with MySQL backend
            await syncUserWithBackend({
                uid: userCredential.user.uid,
                email: userCredential.user.email,
                name: name
            });
            
            await loadUserData(userCredential.user);
            return { success: true, user: userCredential.user };
        } catch (error) {
            console.error("Signup error:", error);
            let errorMessage = error.message;
            if (error.code === 'auth/email-already-in-use') {
                errorMessage = 'This email is already registered. Please login instead.';
            } else if (error.code === 'auth/weak-password') {
                errorMessage = 'Password should be at least 6 characters.';
            }
            return { success: false, error: errorMessage };
        }
    };

    const signIn = async (email, password) => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            await loadUserData(userCredential.user);
            return { success: true, user: userCredential.user };
        } catch (error) {
            console.error("Signin error:", error);
            let errorMessage = error.message;
            if (error.code === 'auth/user-not-found') {
                errorMessage = 'No account found with this email. Please sign up.';
            } else if (error.code === 'auth/wrong-password') {
                errorMessage = 'Incorrect password. Please try again.';
            }
            return { success: false, error: errorMessage };
        }
    };

    const signInWithGoogle = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            
            // Sync with MySQL backend
            await syncUserWithBackend({
                uid: result.user.uid,
                email: result.user.email,
                name: result.user.displayName,
                photoURL: result.user.photoURL
            });
            
            await loadUserData(result.user);
            return { success: true, user: result.user };
        } catch (error) {
            console.error("Google signin error:", error);
            return { success: false, error: error.message };
        }
    };

    const signInWithFacebook = async () => {
        try {
            const result = await signInWithPopup(auth, facebookProvider);
            
            // Sync with MySQL backend
            await syncUserWithBackend({
                uid: result.user.uid,
                email: result.user.email,
                name: result.user.displayName,
                photoURL: result.user.photoURL
            });
            
            await loadUserData(result.user);
            return { success: true, user: result.user };
        } catch (error) {
            console.error("Facebook signin error:", error);
            return { success: false, error: error.message };
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
            setCurrentUser(null);
            setUserData(null);
            return { success: true };
        } catch (error) {
            console.error("Logout error:", error);
            return { success: false, error: error.message };
        }
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            setCurrentUser(user);
            if (user) {
                await loadUserData(user);
            } else {
                setUserData(null);
            }
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    const value = {
        currentUser,
        userData,
        loading,
        signUp,
        signIn,
        signInWithGoogle,
        signInWithFacebook,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};