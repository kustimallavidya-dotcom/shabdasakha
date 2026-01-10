import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Plus, MoreVertical, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Storage } from '../modules/storage';

export default function Books() {
    const navigate = useNavigate();
    const [books, setBooks] = useState([]);

    useEffect(() => {
        const drafts = Storage.getDrafts();
        const myBooks = drafts.filter(d => d.type === 'Book');
        setBooks(myBooks);
    }, []);

    const createNewBook = () => {
        const newBook = {
            title: 'New Book',
            content: '',
            type: 'Book'
        };
        const saved = Storage.saveDraft(newBook);
        navigate(`/book/${saved.id}/edit`);
    };

    return (
        <div className="space-y-6 pb-20">
            <header className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Your Books</h1>
                <Button variant="primary" className="!rounded-full !p-3" onClick={createNewBook}>
                    <Plus size={24} />
                </Button>
            </header>

            <div className="grid gap-4">
                {books.map(book => (
                    <div
                        key={book.id}
                        onClick={() => navigate(`/book/${book.id}/edit`)}
                        className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 cursor-pointer hover:shadow-md transition-shadow"
                    >
                        {/* Minimalist Cover Placeholder */}
                        <div className={`w-20 h-28 bg-amber-100 rounded-md shadow-inner flex items-center justify-center`}>
                            <BookOpen className="text-amber-800 opacity-30" size={32} />
                        </div>

                        <div className="flex-1 flex flex-col justify-between py-1">
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1">{book.title || 'Untitled Book'}</h3>
                                <span className="text-xs font-medium bg-gray-100 px-2 py-1 rounded text-gray-600">Draft</span>
                            </div>

                            <div className="flex items-center justify-between mt-4">
                                <span className="text-xs text-gray-500">
                                    Last edit: {new Date(book.updatedAt).toLocaleDateString()}
                                </span>
                                <button className="p-2 hover:bg-gray-50 rounded-full text-gray-400">
                                    <MoreVertical size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {books.length === 0 && (
                <div className="text-center py-20">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                        <BookOpen size={32} />
                    </div>
                    <h3 className="text-gray-900 font-medium">No books yet</h3>
                    <p className="text-gray-500 text-sm mt-1">Start writing your first book today.</p>
                </div>
            )}
        </div>
    );
}
