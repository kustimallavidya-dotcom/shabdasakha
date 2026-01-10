import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export function Button({ children, onClick, variant = 'primary', className = '', ...props }) {
    const baseStyles = "px-6 py-3 rounded-xl font-bold font-marathi flex items-center gap-2 tactile-btn";
    const variants = {
        primary: "bg-gradient-to-r from-brand-600 to-brand-700 text-white border-2 border-transparent",
        secondary: "bg-white text-brand-700 border-2 border-brand-100 hover:border-brand-200",
        outline: "bg-transparent text-gray-600 border-2 border-gray-300 hover:border-gray-800"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
}
