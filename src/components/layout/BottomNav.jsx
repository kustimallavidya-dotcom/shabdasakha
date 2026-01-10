import React from 'react';
import { Home, Book, Feather, PenTool, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export function BottomNav() {
    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname;

    const tabs = [
        { id: 'home', icon: Home, label: 'Home', path: '/' },
        { id: 'books', icon: Book, label: 'Books', path: '/books' },
        { id: 'poems', icon: Feather, label: 'Poems', path: '/poems' },
        { id: 'blogs', icon: PenTool, label: 'Blogs', path: '/blogs' },
        { id: 'profile', icon: User, label: 'Profile', path: '/profile' }
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe pt-2 px-6 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40">
            <div className="flex justify-between items-center max-w-lg mx-auto">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    // Exact match for home, startsWith for others to handle sub-routes
                    const isActive = tab.path === '/'
                        ? currentPath === '/'
                        : currentPath.startsWith(tab.path);

                    return (
                        <button
                            key={tab.id}
                            onClick={() => navigate(tab.path)}
                            className={`flex flex-col items-center gap-1 p-2 transition-colors duration-200 ${isActive ? 'text-brand-600' : 'text-gray-400 hover:text-gray-600'
                                }`}
                        >
                            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                            <span className="text-[10px] font-medium">{tab.label}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}
