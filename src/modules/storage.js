
// Storage Module - Handles data persistence using LocalStorage

const DB_KEYS = {
    PROFILE: 'shabdasakha_profile',
    DRAFTS: 'shabdasakha_drafts',
    SETTINGS: 'shabdasakha_settings'
};

export const Storage = {
    // Profile
    getProfile: () => {
        const data = localStorage.getItem(DB_KEYS.PROFILE);
        return data ? JSON.parse(data) : { name: '', alias: '', email: '' };
    },
    saveProfile: (profile) => {
        localStorage.setItem(DB_KEYS.PROFILE, JSON.stringify(profile));
    },

    // Drafts
    getDrafts: () => {
        const data = localStorage.getItem(DB_KEYS.DRAFTS);
        return data ? JSON.parse(data) : [];
    },
    saveDraft: (draft) => {
        const drafts = Storage.getDrafts();
        const existingIndex = drafts.findIndex(d => d.id === draft.id);

        if (existingIndex >= 0) {
            drafts[existingIndex] = { ...drafts[existingIndex], ...draft, updatedAt: new Date().toISOString() };
        } else {
            draft.id = Date.now().toString(); // Simple ID generation
            draft.createdAt = new Date().toISOString();
            draft.updatedAt = new Date().toISOString();
            drafts.unshift(draft);
        }

        localStorage.setItem(DB_KEYS.DRAFTS, JSON.stringify(drafts));
        return draft;
    },
    deleteDraft: (id) => {
        const drafts = Storage.getDrafts().filter(d => d.id !== id);
        localStorage.setItem(DB_KEYS.DRAFTS, JSON.stringify(drafts));
    },
    getDraftById: (id) => {
        return Storage.getDrafts().find(d => d.id === id);
    }
};
