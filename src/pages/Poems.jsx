import React, { useState, useEffect, useRef } from 'react';
import { Storage } from '../modules/storage';
import { Button } from '../components/ui/Button';
import { Feather, Plus, Edit2, Trash2, Share2, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';

export default function Poems() {
    const [poems, setPoems] = useState([]);
    const navigate = useNavigate();
    const [isGenerating, setIsGenerating] = useState(false);

    useEffect(() => {
        const allDrafts = Storage.getDrafts();
        const userPoems = allDrafts.filter(d => d.type === 'Poem');
        setPoems(userPoems);
    }, []);

    const createNewPoem = () => {
        const newPoem = {
            title: 'New Poem',
            content: '',
            type: 'Poem'
        };
        const saved = Storage.saveDraft(newPoem);
        navigate(`/book/${saved.id}/edit`);
    };

    const deletePoem = (id) => {
        if (confirm('Are you sure you want to delete this poem?')) {
            Storage.deleteDraft(id);
            setPoems(poems.filter(p => p.id !== id));
        }
    };

    const handleShare = async (poemId) => {
        const element = document.getElementById(`poem-card-${poemId}`);
        if (!element) return;

        setIsGenerating(true);
        try {
            const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#ffffff' });
            const image = canvas.toDataURL("image/png");
            const link = document.createElement("a");
            link.href = image;
            link.download = `Shabdasakha_${poemId}.png`;
            link.click();
        } catch (err) {
            console.error("Share failed", err);
            alert("Could not generate image.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="p-6 space-y-6 pb-24">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Feather className="text-purple-600" /> My Poems
                    </h1>
                    <p className="text-gray-500 text-sm">Express your soul in verses</p>
                </div>
                <Button onClick={createNewPoem} className="!bg-purple-600 hover:!bg-purple-700">
                    <Plus size={18} className="mr-2" /> New Poem
                </Button>
            </header>

            {poems.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                    <Feather size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No poems yet</h3>
                    <p className="text-gray-500 mb-6">Start writing your first masterpiece properly.</p>
                    <Button onClick={createNewPoem} variant="secondary">Create Poem</Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {poems.map(poem => (
                        <div key={poem.id} className="relative group">
                            {/* The Card to be Captured */}
                            <div
                                id={`poem-card-${poem.id}`}
                                className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:border-purple-200 transition-all hover:shadow-md h-full flex flex-col relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-2 h-full bg-purple-600"></div>
                                <h3 className="text-2xl font-bold text-purple-900 mb-4 font-marathi">{poem.title || 'Untitled'}</h3>
                                <p className="text-gray-700 text-lg leading-relaxed font-marathi whitespace-pre-line flex-1">
                                    {poem.content || 'No content...'}
                                </p>
                                <div className="mt-8 pt-4 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400">
                                    <span>© Milind Manugade</span>
                                    <span>Shabdasakha App</span>
                                </div>
                            </div>

                            {/* Action Buttons overlay */}
                            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 p-1 rounded-full backdrop-blur-sm shadow-sm">
                                <button
                                    onClick={() => handleShare(poem.id)}
                                    className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-full"
                                    title="Download Image Card"
                                >
                                    <Download size={16} />
                                </button>
                                <button
                                    onClick={() => navigate(`/book/${poem.id}/edit`)}
                                    className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full"
                                    title="Edit"
                                >
                                    <Edit2 size={16} />
                                </button>
                                <button
                                    onClick={() => deletePoem(poem.id)}
                                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-full"
                                    title="Delete"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Footer Credit */}
            <div className="text-center py-4 text-xs text-gray-400">
                Developed by Milind Manugade
            </div>
        </div>
    );
}
