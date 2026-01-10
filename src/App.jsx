import React, { useState, useEffect } from 'react';
import { PenTool, Check } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Books from './pages/Books';
import BookEditor from './pages/BookEditor';
import Poems from './pages/Poems';
import Blogs from './pages/Blogs';
import Profile from './pages/Profile';
import Login from './pages/Login';

// --- Splash Screen Component ---
function SplashScreen({ onFinish }) {
    useEffect(() => {
        const timer = setTimeout(onFinish, 3000);
        return () => clearTimeout(timer);
    }, [onFinish]);

    return (
        <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50">
            {/* Animation specific: Hand writing logic simulated with CSS */}
            <div className="relative mb-6">
                <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-600 animate-width" style={{ width: '0%' }}></div>
                </div>
                {/* Simulated Hand/Pen Movement */}
                <div className="absolute top-[-40px] left-0 animate-moveRight">
                    <PenTool className="text-brand-600 fill-brand-100" size={48} />
                </div>
            </div>

            <h1 className="text-4xl font-bold text-center text-gray-800 tracking-wide font-marathi opacity-0 animate-fadeIn delay-2200">शब्दसखा</h1>
            <p className="text-gray-500 mt-2 text-sm italic opacity-0 animate-fadeIn delay-2500">"एकदा लिहा, आयुष्यभर जपा"</p>

            <div className="absolute bottom-10 text-xs text-gray-400 opacity-0 animate-fadeIn delay-2800">
                Developed by Milind Manugade
            </div>
        </div>
    );
}

// --- Protected Route Component ---
const ProtectedRoute = ({ children }) => {
    const { currentUser, loading } = useAuth();

    if (loading) return <div className="h-screen flex items-center justify-center"><span className="animate-spin text-brand-600">Loading...</span></div>;

    if (!currentUser) {
        return <Navigate to="/login" />;
    }
    return children;
};

// --- Language Selector Modal ---
function LanguageSelector({ onSelect }) {
    const langs = [
        { code: 'mr', name: 'मराठी', sub: 'Marathi' },
        { code: 'hi', name: 'हिंदी', sub: 'Hindi' },
        { code: 'en', name: 'English', sub: 'English' }
    ];

    return (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6">
            <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl animate-in zoom-in-95">
                <h2 className="text-xl font-bold text-center mb-6">Select Language / भाषा निवडा</h2>
                <div className="space-y-3">
                    {langs.map(l => (
                        <button
                            key={l.code}
                            onClick={() => onSelect(l.code)}
                            className="w-full p-4 rounded-xl border border-gray-200 flex justify-between items-center hover:border-brand-500 hover:bg-brand-50 transition-all group"
                        >
                            <div className="text-left">
                                <span className="block font-bold text-lg text-gray-800">{l.name}</span>
                                <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">{l.sub}</span>
                            </div>
                            <div className="w-6 h-6 rounded-full border-2 border-gray-200 group-hover:border-brand-500 group-hover:bg-brand-500 flex items-center justify-center transition-colors">
                                <Check size={14} className="text-white opacity-0 group-hover:opacity-100" />
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

// --- Main App Logic Component ---
function AppContent() {
    const [showSplash, setShowSplash] = useState(true);
    const { language, setLanguage } = useLanguage();
    const [showLangSelector, setShowLangSelector] = useState(false);

    // Initial Check
    useEffect(() => {
        // Check if language was previously selected
        const savedLang = localStorage.getItem('shabdasakha_lang');
        if (!savedLang) {
            // Delay language selector until splash is done
            setTimeout(() => setShowLangSelector(true), 3100);
        }
    }, []);

    const handleLangSelect = (code) => {
        setLanguage(code);
        localStorage.setItem('shabdasakha_lang', code);
        setShowLangSelector(false);
    };

    if (showSplash) {
        return <SplashScreen onFinish={() => setShowSplash(false)} />;
    }

    return (
        <>
            {showLangSelector && <LanguageSelector onSelect={handleLangSelect} />}
            <Routes>
                <Route path="/login" element={<Login />} />

                {/* Protected Routes */}
                <Route path="/" element={
                    <ProtectedRoute>
                        <Layout><Home /></Layout>
                    </ProtectedRoute>
                } />
                <Route path="/books" element={
                    <ProtectedRoute>
                        <Layout><Books /></Layout>
                    </ProtectedRoute>
                } />
                <Route path="/book/:id/edit" element={
                    <ProtectedRoute>
                        <BookEditor /> {/* Full screen editor, no layout */}
                    </ProtectedRoute>
                } />
                <Route path="/poems" element={
                    <ProtectedRoute>
                        <Layout><Poems /></Layout>
                    </ProtectedRoute>
                } />
                <Route path="/blogs" element={
                    <ProtectedRoute>
                        <Layout><Blogs /></Layout>
                    </ProtectedRoute>
                } />
                <Route path="/profile" element={
                    <ProtectedRoute>
                        <Layout><Profile /></Layout>
                    </ProtectedRoute>
                } />
            </Routes>
        </>
    );
}

function App() {
    return (
        <Router>
            <AuthProvider>
                <LanguageProvider>
                    <AppContent />
                </LanguageProvider>
            </AuthProvider>
        </Router>
    );
}

export default App;
