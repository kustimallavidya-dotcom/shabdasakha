import React from 'react';
import { BottomNav } from './BottomNav';
import { useLocation } from 'react-router-dom';

export function Layout({ children }) {
    const location = useLocation();
    const isEditor = location.pathname.includes('/book/');

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <main className={`flex-1 ${!isEditor ? 'pb-20 p-4' : ''} max-w-lg mx-auto w-full`}>
                {children}
            </main>
            {!isEditor && <BottomNav />}
        </div>
    );
}
