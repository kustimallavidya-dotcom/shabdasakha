
import React, { useState, useEffect } from 'react';
import { Storage } from '../modules/storage';
import { Button } from '../components/ui/Button';
import { User, Mail, Save, Camera, Book, Feather, Globe, LogOut } from 'lucide-react';

export default function Profile() {
    const [profile, setProfile] = useState({ name: '', alias: '', email: '', bio: '' });
    const [stats, setStats] = useState({ books: 0, poems: 0, blogs: 0 });
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const saved = Storage.getProfile();
        if (saved) setProfile(saved);

        // Calculate Stats
        const drafts = Storage.getDrafts();
        setStats({
            books: drafts.filter(d => d.type === 'Book').length,
            poems: drafts.filter(d => d.type === 'Poem').length,
            blogs: drafts.filter(d => d.type === 'Blog').length
        });
    }, []);

    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        setIsSaving(true);
        Storage.saveProfile(profile);
        setTimeout(() => setIsSaving(false), 800);
    };

    const handleLogout = () => {
        if (confirm("Are you sure you want to logout? This will clear local session.")) {
            // In real app, firebase.auth().signOut()
            alert("Logged out successfully");
        }
    };

    return (
        <div className="p-6 pb-24 max-w-2xl mx-auto">
            <header className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Your Profile</h1>
                <p className="text-gray-500 text-sm">Manage your personal information and pen name.</p>
            </header>

            <div className="space-y-6">

                {/* Stats Card (Sahitya Sampada) */}
                <div className="bg-brand-600 rounded-2xl p-6 text-white shadow-lg">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2 font-marathi">
                        साहित्य संपदा (Creative Wealth)
                    </h2>
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="bg-white/10 rounded-xl p-3">
                            <Book className="mx-auto mb-1 opacity-80" size={20} />
                            <span className="block text-2xl font-bold">{stats.books}</span>
                            <span className="text-xs opacity-70">Books</span>
                        </div>
                        <div className="bg-white/10 rounded-xl p-3">
                            <Feather className="mx-auto mb-1 opacity-80" size={20} />
                            <span className="block text-2xl font-bold">{stats.poems}</span>
                            <span className="text-xs opacity-70">Poems</span>
                        </div>
                        <div className="bg-white/10 rounded-xl p-3">
                            <Globe className="mx-auto mb-1 opacity-80" size={20} />
                            <span className="block text-2xl font-bold">{stats.blogs}</span>
                            <span className="text-xs opacity-70">Blogs</span>
                        </div>
                    </div>
                </div>

                {/* Profile Form */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-6">
                    {/* Avatar Section */}
                    <div className="flex flex-col items-center mb-6">
                        <div className="w-24 h-24 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 mb-3 relative group cursor-pointer border-4 border-white shadow-sm">
                            <span className="text-3xl font-bold">
                                {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
                            </span>
                            <div className="absolute inset-0 bg-black/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Camera className="text-white" />
                            </div>
                        </div>
                        <p className="text-sm text-gray-500">Tap to change photo</p>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    name="name"
                                    value={profile.name}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                                    placeholder="Enter your full name"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Pen Name (Alias)</label>
                            <div className="relative">
                                <Feather className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    name="alias"
                                    value={profile.alias}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                                    placeholder="E.g., Kavi Sameer"
                                />
                            </div>
                            <p className="text-xs text-gray-500 mt-1">This will be displayed on your published work.</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="email"
                                    name="email"
                                    value={profile.email}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                                    placeholder="email@example.com"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4">
                        <Button
                            onClick={handleSave}
                            className="w-full justify-center"
                            disabled={isSaving}
                        >
                            {isSaving ? 'Saving...' : <><Save size={18} className="mr-2" /> Save Changes</>}
                        </Button>
                    </div>
                </div>

                {/* Additional Options */}
                <div className="space-y-3">
                    <a href="mailto:milindsoftlabs@gmail.com" className="block w-full p-4 bg-white border border-gray-200 rounded-xl text-center text-gray-600 hover:bg-gray-50 font-medium transition-colors">
                        Contact Developer
                    </a>

                    <button onClick={handleLogout} className="block w-full p-4 bg-red-50 border border-red-100 rounded-xl text-center text-red-600 hover:bg-red-100 font-medium transition-colors flex items-center justify-center gap-2">
                        <LogOut size={18} /> Logout
                    </button>
                </div>

                <div className="text-center text-xs text-gray-400 pb-8">
                    Developed by Milind Manugade
                </div>
            </div>
        </div>
    );
}

