import React, { useState, useEffect } from 'react';
import { Storage } from '../modules/storage';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/Button';
import { Book, Feather, PenTool } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export default function Home() {
    const { t } = useLanguage();
    const navigate = useNavigate();

    // Mock data for recent activity

    const [recentWork, setRecentWork] = useState([]);

    useEffect(() => {
        const drafts = Storage.getDrafts();
        // Take top 3 most recent
        setRecentWork(drafts.slice(0, 3));
    }, []);

    const createNew = (type) => {
        if (type === 'Poem') navigate('/poems');
        else navigate('/books');
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{t('welcome')}</h1>
                    <p className="text-sm text-gray-500">Today is a great day to write.</p>
                </div>
                <div onClick={() => navigate('/profile')} className="h-10 w-10 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-bold cursor-pointer">
                    MM
                </div>
            </header>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
                <div onClick={() => createNew('Book')} className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 hover:border-brand-200 transition-colors cursor-pointer">
                    <div className="h-12 w-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                        <Book size={24} />
                    </div>
                    <span className="font-medium text-gray-700">New Book</span>
                </div>
                <div onClick={() => createNew('Poem')} className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 hover:border-purple-200 transition-colors cursor-pointer">
                    <div className="h-12 w-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
                        <Feather size={24} />
                    </div>
                    <span className="font-medium text-gray-700">New Poem</span>
                </div>
            </div>

            {/* Recent Work */}
            <section>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-gray-900">Recent Work</h2>
                    <button className="text-sm text-brand-600 font-medium">View All</button>
                </div>
                <div className="space-y-3">
                    {recentWork.map(work => (
                        <div key={work.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${work.type === 'Book' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                                    {work.type === 'Book' ? <Book size={18} /> : <Feather size={18} />}
                                </div>
                                <div>
                                    <h3 className="font-medium text-gray-900">{work.title}</h3>
                                    <p className="text-xs text-gray-500">{work.type} • {new Date(work.updatedAt).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <Button variant="secondary" className="!px-3 !py-1 text-xs">Edit</Button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Daily Quote / Inspiration */}
            <div className="bg-gradient-to-r from-brand-600 to-blue-500 rounded-2xl p-6 text-white shadow-lg">
                <h3 className="font-marathi text-xl font-bold mb-2">"शब्दांचे सामर्थ्य अफाट आहे."</h3>
                <p className="text-blue-100 text-sm">Keep writing, your words can change the world.</p>
            </div>
        </div>
    );
}
