import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { PenTool } from 'lucide-react';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleGoogleLogin = async (customName) => {
        setLoading(true);
        try {
            await login(customName); // Should pass name to Auth Context
            navigate('/');
        } catch (error) {
            console.error("Login failed", error);
            alert("Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-brand-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-72 h-72 bg-purple-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

            <div className="w-full max-w-sm text-center space-y-8 z-10">

                {/* Logo Section */}
                <div className="flex flex-col items-center animate-in slide-in-from-bottom-5 duration-700">
                    <div className="w-20 h-20 bg-gradient-to-br from-brand-500 to-purple-600 rounded-2xl shadow-xl flex items-center justify-center mb-6 rotate-3 transform hover:rotate-6 transition-transform">
                        <PenTool className="text-white w-10 h-10" />
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-2 font-marathi tracking-wide">शब्दसखा</h1>
                    <p className="text-gray-500 italic font-marathi">"एकदा लिहा, आयुष्यभर जपा"</p>
                </div>

                {/* Login Button */}
                <div className="space-y-4 animate-in slide-in-from-bottom-10 duration-1000 delay-200 w-full">

                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Type your Name..."
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all text-center text-lg font-bold text-gray-800"
                            id="userNameInput"
                        />
                    </div>

                    <button
                        onClick={() => {
                            const name = document.getElementById('userNameInput').value;
                            if (!name.trim()) return alert("Please enter your name");
                            handleGoogleLogin(name);
                        }}
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-brand-600 to-brand-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl hover:translate-y-[-2px] transition-all active:scale-95 flex items-center justify-center gap-2 tactile-btn group"
                    >
                        {loading ? (
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        ) : (
                            <>
                                Start Writing
                                <div className="p-1 bg-white/20 rounded-full">
                                    <PenTool size={14} className="text-white" />
                                </div>
                            </>
                        )}
                    </button>

                    <div className="relative flex py-2 items-center">
                        <div className="flex-grow border-t border-gray-200"></div>
                        <span className="flex-shrink mx-4 text-gray-300 text-xs uppercase">Or</span>
                        <div className="flex-grow border-t border-gray-200"></div>
                    </div>

                    <button
                        onClick={() => handleGoogleLogin("User")}
                        className="w-full bg-white border border-gray-200 text-gray-500 font-medium py-3 px-4 rounded-xl hover:bg-gray-50 transition-all active:scale-95 flex items-center justify-center gap-3 text-sm"
                    >
                        <svg className="w-4 h-4 opacity-50" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="#EA4335" d="M12 4.16c1.64 0 3.12.56 4.26 1.64l3.18-3.18C17.45 1.09 14.97 0 12 0 7.7 0 3.99 2.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Continue with Google (Demo)
                    </button>

                    <p className="text-xs text-gray-400">
                        By continuing, you agree to our Terms & Privacy Policy.
                    </p>
                </div>
            </div>

            <div className="absolute bottom-6 text-xs text-gray-300">
                Version 1.0.0
            </div>
        </div>
    );
}
