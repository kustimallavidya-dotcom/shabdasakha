import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Settings, Printer, X, Book as BookIcon } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Storage } from '../modules/storage';
import jsPDF from 'jspdf';

export default function BookEditor() {
    const { id } = useParams();
    const navigate = useNavigate();

    // Core Data
    const [draft, setDraft] = useState({
        title: '',
        content: '',
        genre: 'Novel',
        isbn: '',
        chapters: []
    });

    // UI States
    const [lastSaved, setLastSaved] = useState(null);
    const [showPrintModal, setShowPrintModal] = useState(false);
    const [showMetadata, setShowMetadata] = useState(false);

    // Print Settings
    const [printSettings, setPrintSettings] = useState({
        paperSize: 'a4', // a4, a5
        fontSize: 12
    });

    // Load draft on mount
    useEffect(() => {
        const loadedDraft = Storage.getDraftById(id);
        if (loadedDraft) {
            setDraft(loadedDraft);
            setLastSaved(new Date(loadedDraft.updatedAt));
        } else {
            setDraft({ title: 'Untitled', content: '', id, type: 'Book', genre: 'Fiction' });
        }
    }, [id]);

    const handleSave = () => {
        const updatedDraft = {
            ...draft,
            updatedAt: new Date().toISOString()
        };
        Storage.saveDraft(updatedDraft);
        setLastSaved(new Date());
    };

    // --- Print / Auto-DTP Engine ---
    const handleExportPDF = () => {
        const doc = new jsPDF({
            format: printSettings.paperSize,
            unit: 'mm'
        });

        // Page Config
        const PAGE_WIDTH = doc.internal.pageSize.getWidth();
        const PAGE_HEIGHT = doc.internal.pageSize.getHeight();
        const MARGIN = printSettings.paperSize === 'a5' ? 15 : 20;
        const CONTENT_WIDTH = PAGE_WIDTH - (MARGIN * 2);

        // 1. Title Page
        doc.setFont("helvetica", "bold");
        doc.setFontSize(24);
        doc.text(draft.title || 'Untitled', PAGE_WIDTH / 2, PAGE_HEIGHT / 3, { align: 'center' });

        doc.setFontSize(14);
        doc.setFont("helvetica", "normal");
        doc.text("by", PAGE_WIDTH / 2, (PAGE_HEIGHT / 3) + 10, { align: 'center' });
        doc.text("Milind Manugade (Author)", PAGE_WIDTH / 2, (PAGE_HEIGHT / 3) + 20, { align: 'center' }); // Dynamic in real app

        if (draft.isbn) {
            doc.setFontSize(10);
            doc.text(`ISBN: ${draft.isbn}`, PAGE_WIDTH / 2, PAGE_HEIGHT - 20, { align: 'center' });
        }

        // 2. Copyright Page
        doc.addPage();
        doc.setFontSize(10);
        doc.text("Copyright © 2026", MARGIN, PAGE_HEIGHT - 30);
        doc.text("All rights reserved.", MARGIN, PAGE_HEIGHT - 25);
        if (draft.isbn) doc.text(`ISBN: ${draft.isbn}`, MARGIN, PAGE_HEIGHT - 20);
        doc.text("Created with Shabdasakha PWA", MARGIN, PAGE_HEIGHT - 15);

        // 3. Content
        doc.addPage();
        doc.setFontSize(printSettings.fontSize);

        const splitText = doc.splitTextToSize(draft.content, CONTENT_WIDTH);
        doc.text(splitText, MARGIN, MARGIN + 10);

        doc.save(`${draft.title}_${printSettings.paperSize}.pdf`);
        setShowPrintModal(false);
    };

    return (
        <div className="h-screen bg-[#fdfbf7] flex flex-col font-sans">
            {/* Top Bar */}
            <header className="bg-white border-b border-gray-200 p-3 md:p-4 flex justify-between items-center shadow-sm z-20 sticky top-0">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors active:scale-95">
                        <ArrowLeft size={20} className="text-gray-600" />
                    </button>
                    <div>
                        <input
                            value={draft.title}
                            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                            className="font-bold text-gray-900 leading-tight border-none focus:ring-0 p-0 text-lg bg-transparent w-40 md:w-auto truncate"
                            placeholder="Enter Title"
                        />
                        <p className="text-[10px] md:text-xs text-gray-500 flex items-center gap-1">
                            {draft.genre} • {lastSaved ? 'Saved' : 'Unsaved'}
                        </p>
                    </div>
                </div>
                <div className="flex gap-1 md:gap-2">
                    <button
                        onClick={() => setShowMetadata(true)}
                        className="p-2 text-gray-500 hover:text-brand-600 hover:bg-brand-50 rounded-full transition-colors active:scale-95"
                        title="Book Settings"
                    >
                        <Settings size={20} />
                    </button>
                    <button
                        onClick={() => setShowPrintModal(true)}
                        className="p-2 text-gray-500 hover:text-brand-600 hover:bg-brand-50 rounded-full transition-colors active:scale-95"
                        title="Print / DTP"
                    >
                        <Printer size={20} />
                    </button>
                    <Button onClick={handleSave} variant="primary" className="!px-3 md:!px-4 !py-1 text-xs md:text-sm">
                        <Save size={16} className="md:mr-2" /> <span className="hidden md:inline">Save</span>
                    </Button>
                </div>
            </header>

            {/* Main Editor */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 flex justify-center">
                <div className="w-full max-w-3xl bg-white min-h-[80vh] shadow-sm p-8 md:p-16 border border-gray-100 focus-within:ring-1 focus-within:ring-brand-100 transition-all">
                    <textarea
                        value={draft.content}
                        onChange={(e) => setDraft({ ...draft, content: e.target.value })}
                        className="w-full h-full min-h-[60vh] resize-none border-none focus:ring-0 text-lg md:text-xl leading-relaxed text-gray-800 font-marathi placeholder-gray-300"
                        placeholder="Once upon a time..."
                    />
                </div>
            </div>

            {/* Footer Credit */}
            <div className="text-center py-2 text-[10px] text-gray-400 bg-gray-50 border-t border-gray-100">
                Developed by Milind Manugade
            </div>

            {/* --- Modals --- */}

            {/* Auto-DTP / Print Modal */}
            {showPrintModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-gray-800 flex items-center gap-2">
                                <Printer size={18} /> Auto-DTP Engine
                            </h3>
                            <button onClick={() => setShowPrintModal(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Paper Size</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['a4', 'a5', 'letter', 'legal'].map(size => (
                                        <button
                                            key={size}
                                            onClick={() => setPrintSettings({ ...printSettings, paperSize: size })}
                                            className={`py-2 px-3 rounded-lg border text-sm uppercase ${printSettings.paperSize === size ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-100 flex gap-2">
                                <div className="text-3xl">📘</div>
                                <div>
                                    <p className="text-xs font-bold text-yellow-800">Preview: {draft.title}</p>
                                    <p className="text-[10px] text-yellow-700">Includes Title Page, Copyright Page (ISBN: {draft.isbn || 'N/A'}), and Content formatted for {printSettings.paperSize.toUpperCase()}.</p>
                                </div>
                            </div>

                            <Button onClick={handleExportPDF} className="w-full justify-center py-3">
                                Download Print-Ready PDF
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Metadata Modal */}
            {showMetadata && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-gray-800 flex items-center gap-2">
                                <BookIcon size={18} /> Book Metadata
                            </h3>
                            <button onClick={() => setShowMetadata(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Genre</label>
                                <select
                                    value={draft.genre}
                                    onChange={(e) => setDraft({ ...draft, genre: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                >
                                    <option>Novel</option>
                                    <option>Poetry Collection</option>
                                    <option>Short Stories</option>
                                    <option>Educational</option>
                                    <option>Biography</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">ISBN</label>
                                <input
                                    value={draft.isbn}
                                    onChange={(e) => setDraft({ ...draft, isbn: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded-lg font-mono text-sm"
                                    placeholder="978-3-16-148410-0"
                                />
                                <div className="mt-2 flex justify-between items-center">
                                    <span className="text-xs text-gray-500">Need an ISBN?</span>
                                    <a href="https://isbn.gov.in" target="_blank" rel="noreferrer" className="text-xs text-brand-600 font-medium hover:underline">Apply at isbn.gov.in</a>
                                </div>
                            </div>
                            <Button onClick={() => setShowMetadata(false)} className="w-full justify-center">
                                Save Details
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
