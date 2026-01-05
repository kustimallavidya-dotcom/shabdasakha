
import { Storage } from './storage.js';
import { PDFGenerator } from './pdf-generator.js';

export const UI = {
    mountHome: (container) => {
        const stats = Storage.getDrafts().reduce((acc, curr) => {
            acc.total++;
            return acc;
        }, { total: 0 });

        container.innerHTML = `
            <div class="home-view fade-in">
                <div class="welcome-card">
                    <h2>सुस्वागतम, ${Storage.getProfile().alias || 'लेखक'}!</h2>
                    <p>आज आपण काय लिहिणार आहात?</p>
                    <button class="btn-primary" id="home-new-write-btn">
                        नवीन लिखाण सुरू करा
                    </button>
                </div>
                
                <div class="stats-grid">
                    <div class="stat-card">
                        <h3>एकूण साहित्य</h3>
                        <span class="count">${stats.total}</span>
                    </div>
                    <div class="stat-card">
                        <h3>शेवटचे लेखन</h3>
                        <span class="count" style="font-size: 1rem; color: var(--text-muted)">
                            ${stats.total > 0 ? new Date(Storage.getDrafts()[0].updatedAt).toLocaleDateString('mr-IN') : '-'}
                        </span>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('home-new-write-btn').addEventListener('click', () => {
            document.querySelector('[data-target=write]').click();
        });
    },

    mountWrite: (container, draftId = null) => {
        const draft = draftId ? Storage.getDraftById(draftId) : { title: '', content: '' };

        container.innerHTML = `
            <div class="write-view fade-in">
                <div class="editor-toolbar">
                    <input type="text" id="doc-title" placeholder="शीर्षक द्या..." class="title-input" value="${draft.title}">
                </div>
                <div class="editor-area">
                    <textarea id="main-editor" placeholder="येथे लिहा...">${draft.content}</textarea>
                </div>
                <div class="editor-actions">
                    <button id="save-btn" class="btn-secondary">सेव्ह करा</button>
                    <button id="export-btn" class="btn-secondary">PDF</button>
                    <button id="done-btn" class="btn-primary">पूर्ण झाले</button>
                </div>
            </div>
        `;

        const saveHandler = () => {
            const title = document.getElementById('doc-title').value;
            const content = document.getElementById('main-editor').value;
            if (!title && !content) return null;

            const savedDraft = Storage.saveDraft({
                id: draftId,
                title,
                content
            });
            draftId = savedDraft.id;
            return savedDraft;
        };

        document.getElementById('save-btn').addEventListener('click', () => {
            if (saveHandler()) alert('सेव्ह झाले!');
        });

        document.getElementById('export-btn').addEventListener('click', async () => {
            const title = document.getElementById('doc-title').value;
            const content = document.getElementById('main-editor').value;

            if (!title && !content) { alert('काहीतरी लिहा!'); return; }

            const tempDiv = document.createElement('div');
            tempDiv.id = 'pdf-content-area';
            tempDiv.style.background = 'white';
            tempDiv.style.color = 'black';
            tempDiv.style.padding = '40px';
            tempDiv.style.width = '210mm';
            tempDiv.style.position = 'fixed';
            tempDiv.style.top = '-10000px';

            tempDiv.innerHTML = `
                <h1 style="text-align: center; color: #333; margin-bottom: 2rem;">${title}</h1>
                <div style="font-size: 14pt; line-height: 1.6; white-space: pre-wrap;">${content}</div>
                <div style="margin-top: 3rem; text-align: center; color: #888; border-top: 1px solid #ddd; padding-top: 1rem;">
                    <small>शब्दांचा सोबती - शब्दसखा ॲप द्वारे निर्मित</small>
                </div>
             `;

            document.body.appendChild(tempDiv);
            await PDFGenerator.generate('pdf-content-area', title || 'Shabdasakha_Export');
            document.body.removeChild(tempDiv);
        });

        document.getElementById('done-btn').addEventListener('click', () => {
            saveHandler();
            document.querySelector('[data-target=codex]').click();
        });
    },

    mountCodex: (container) => {
        const drafts = Storage.getDrafts();

        let listHtml = '';
        if (drafts.length === 0) {
            listHtml = '<div class="empty-state"><p>अद्याप कोणतेही साहित्य नाही.</p></div>';
        } else {
            listHtml = drafts.map(d => `
                <div class="draft-item" data-id="${d.id}" style="background:var(--bg-card); padding:1rem; margin-bottom:1rem; border-radius:8px; border:1px solid var(--border); cursor:pointer;">
                    <h4 style="margin-bottom:0.5rem">${d.title || '(शीर्षक नाही)'}</h4>
                    <p style="color:var(--text-muted); font-size:0.8rem; overflow:hidden; white-space:nowrap; text-overflow:ellipsis;">${d.content.substring(0, 50)}...</p>
                    <div style="margin-top:0.5rem; text-align:right;">
                        <small style="color:var(--text-muted)">${new Date(d.updatedAt).toLocaleDateString('mr-IN')}</small>
                    </div>
                </div>
            `).join('');
        }

        container.innerHTML = `
            <div class="codex-view fade-in">
                <h2 style="margin-bottom:1rem;">माझे साहित्य</h2>
                <div class="content-list">
                    ${listHtml}
                </div>
            </div>
        `;

        container.querySelectorAll('.draft-item').forEach(item => {
            item.addEventListener('click', () => {
                const id = item.dataset.id;
                const event = new CustomEvent('navigate', { detail: { target: 'write', params: { id } } });
                document.dispatchEvent(event);
            });
        });
    },

    mountProfile: (container) => {
        const profile = Storage.getProfile();

        container.innerHTML = `
            <div class="profile-view fade-in">
                <div class="profile-header">
                    <div class="avatar-placeholder">👤</div>
                    <h3>${profile.name || 'लेखक'}</h3>
                    <p>${profile.email || 'कवी / लेखक'}</p>
                </div>
                <form id="profile-form" class="profile-form">
                    <div class="form-group">
                        <label>पूर्ण नाव</label>
                        <input type="text" id="p-name" value="${profile.name || ''}" placeholder="तुमचे नाव">
                    </div>
                    <div class="form-group">
                        <label>टोपणनाव</label>
                        <input type="text" id="p-alias" value="${profile.alias || ''}" placeholder="जसे: कुसुमाग्रज">
                    </div>
                    <div class="form-group">
                        <label>ईमेल</label>
                        <input type="email" id="p-email" value="${profile.email || ''}" placeholder="email@example.com">
                    </div>
                    <button type="submit" class="btn-primary">अपडेट करा</button>
                </form>
            </div>
        `;

        document.getElementById('profile-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('p-name').value;
            const alias = document.getElementById('p-alias').value;
            const email = document.getElementById('p-email').value;

            Storage.saveProfile({ name, alias, email });
            alert('प्रोफाइल अपडेट झाले!');
        });
    }
};
