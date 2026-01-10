import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const LANGUAGES = {
    MARATHI: 'mr',
    HINDI: 'hi',
    ENGLISH: 'en'
};

const TRANSLATIONS = {
    [LANGUAGES.MARATHI]: {
        appName: 'शब्दसखा',
        slogan: 'एकदा लिहा, आयुष्यभर जपा',
        home: 'मुख्यपृष्ठ',
        books: 'पुस्तके',
        profile: 'प्रोफाइल',
        welcome: 'शब्दसखा मध्ये स्वागत आहे'
    },
    [LANGUAGES.HINDI]: {
        appName: 'शब्दसखा',
        slogan: 'एक बार लिखें, जीवन भर सहेजें',
        home: 'होम',
        books: 'किताबें',
        profile: 'प्रोफाइल',
        welcome: 'शब्दसखा में आपका स्वागत है'
    },
    [LANGUAGES.ENGLISH]: {
        appName: 'Shabdasakha',
        slogan: 'Write once, preserve for a lifetime',
        home: 'Home',
        books: 'Books',
        profile: 'Profile',
        welcome: 'Welcome to Shabdasakha'
    }
};

export function useLanguage() {
    return useContext(LanguageContext);
}

export function LanguageProvider({ children }) {
    const [currentLanguage, setCurrentLanguage] = useState(LANGUAGES.MARATHI);

    const t = (key) => {
        return TRANSLATIONS[currentLanguage][key] || key;
    };

    const value = {
        currentLanguage,
        setLanguage: setCurrentLanguage,
        t
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}
