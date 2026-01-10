import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, googleProvider } from '../services/firebase';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    async function login(customName) {
        try {
            await signInWithPopup(auth, googleProvider);
        } catch (error) {
            console.warn("Firebase login failed (likely due to missing config). Falling back to mock login.");

            // Handle if customName is passed (and check if it's not an event object just in case)
            const displayName = (typeof customName === 'string' && customName)
                ? customName
                : 'Writer';

            // Mock Login for Demo
            const mockUser = {
                uid: 'mock-user-123',
                displayName: displayName,
                email: 'writer@shabdasakha.app', // Generic email
                photoURL: null
            };
            setCurrentUser(mockUser);
            localStorage.setItem('shabdasakha_user', JSON.stringify(mockUser));
        }
    }

    function logout() {
        setCurrentUser(null);
        localStorage.removeItem('shabdasakha_user');
        return signOut(auth).catch(() => { });
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                setCurrentUser(user);
            } else {
                // Check fallback
                const stored = localStorage.getItem('shabdasakha_user');
                if (stored) {
                    setCurrentUser(JSON.parse(stored));
                } else {
                    setCurrentUser(null);
                }
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const value = {
        currentUser,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
