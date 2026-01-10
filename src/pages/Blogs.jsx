import React, { useState, useEffect } from 'react';
import { Storage } from '../modules/storage';
import { Button } from '../components/ui/Button';
import { PenTool, Plus, Edit2, Trash2, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Blogs() {
    const [blogs, setBlogs] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const allDrafts = Storage.getDrafts();
        // Filter only blogs
        const userBlogs = allDrafts.filter(d => d.type === 'Blog');
        setBlogs(userBlogs);
    }, []);

    const createNewBlog = () => {
        const newBlog = {
            title: 'New Blog Post',
            content: '',
            type: 'Blog'
        };
        const saved = Storage.saveDraft(newBlog);
        navigate(`/book/${saved.id}/edit`);
    };

    const deleteBlog = (id) => {
        if (confirm('Are you sure you want to delete this blog post?')) {
            Storage.deleteDraft(id);
            setBlogs(blogs.filter(b => b.id !== id));
        }
    };

    return (
        <div className="p-6 space-y-6 pb-24">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Globe className="text-teal-600" /> My Blogs
                    </h1>
                    <p className="text-gray-500 text-sm">Validating thoughts, one post at a time.</p>
                </div>
                <Button onClick={createNewBlog} className="!bg-teal-600 hover:!bg-teal-700">
                    <Plus size={18} className="mr-2" /> New Post
                </Button>
            </header>

            {blogs.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                    <PenTool size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No blogs yet</h3>
                    <p className="text-gray-500 mb-6">Start expressing your thoughts to the world.</p>
                    <Button onClick={createNewBlog} variant="secondary">Create Blog Post</Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {blogs.map(blog => (
                        <div key={blog.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-teal-200 transition-all hover:shadow-md group">
                            <h3 className="text-xl font-bold text-gray-900 mb-2 font-marathi">{blog.title || 'Untitled Post'}</h3>
                            <p className="text-gray-500 text-sm line-clamp-3 mb-4 font-marathi whitespace-pre-line">
                                {blog.content || 'No content...'}
                            </p>
                            <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
                                <span className="text-xs text-gray-400">
                                    {new Date(blog.updatedAt).toLocaleDateString()}
                                </span>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => navigate(`/book/${blog.id}/edit`)}
                                        className="p-2 text-gray-400 hover:text-teal-600 hover:bg-teal-50 rounded-full transition-colors"
                                    >
                                        <Edit2 size={16} />
                                    </button>
                                    <button
                                        onClick={() => deleteBlog(blog.id)}
                                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
