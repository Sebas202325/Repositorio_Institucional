// Utilidades y funciones compartidas

// Sistema de notificaciones
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    if (!notification) return;
    
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Navegación móvil
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // Cerrar menú al hacer clic en un enlace
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Cargar estadísticas en la página principal
    if (document.getElementById('totalDocuments')) {
        loadHomeStats();
    }
    
    // Cargar documentos recientes en la página principal
    if (document.getElementById('recentDocuments')) {
        loadRecentDocuments();
    }
});

// Gestión de almacenamiento local
const Storage = {
    get(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('Error al leer del localStorage:', error);
            return null;
        }
    },
    
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Error al escribir en localStorage:', error);
            return false;
        }
    },
    
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error al eliminar de localStorage:', error);
            return false;
        }
    }
};

// Gestión de documentos
const DocumentManager = {
    getAll() {
        return Storage.get('documents') || [];
    },
    
    getById(id) {
        const documents = this.getAll();
        return documents.find(doc => doc.id === id);
    },
    
    add(document) {
        const documents = this.getAll();
        const newDocument = {
            id: Date.now().toString(),
            ...document,
            createdAt: new Date().toISOString()
        };
        documents.push(newDocument);
        Storage.set('documents', documents);
        return newDocument;
    },
    
    update(id, updates) {
        const documents = this.getAll();
        const index = documents.findIndex(doc => doc.id === id);
        if (index !== -1) {
            documents[index] = { ...documents[index], ...updates };
            Storage.set('documents', documents);
            return documents[index];
        }
        return null;
    },
    
    delete(id) {
        const documents = this.getAll();
        const filtered = documents.filter(doc => doc.id !== id);
        Storage.set('documents', filtered);
        return true;
    },
    
    search(criteria) {
        const documents = this.getAll();
        return documents.filter(doc => {
            let matches = true;
            
            if (criteria.title) {
                matches = matches && doc.title.toLowerCase().includes(criteria.title.toLowerCase());
            }
            
            if (criteria.author) {
                matches = matches && doc.author.toLowerCase().includes(criteria.author.toLowerCase());
            }
            
            if (criteria.category && criteria.category !== 'todas') {
                matches = matches && doc.category === criteria.category;
            }
            
            if (criteria.keywords) {
                const keywords = criteria.keywords.toLowerCase().split(',').map(k => k.trim());
                matches = matches && keywords.some(keyword => 
                    doc.title.toLowerCase().includes(keyword) ||
                    doc.description.toLowerCase().includes(keyword) ||
                    (doc.keywords && doc.keywords.toLowerCase().includes(keyword))
                );
            }
            
            if (criteria.description) {
                matches = matches && doc.description.toLowerCase().includes(criteria.description.toLowerCase());
            }
            
            if (criteria.dateFrom) {
                matches = matches && new Date(doc.date) >= new Date(criteria.dateFrom);
            }
            
            if (criteria.dateTo) {
                matches = matches && new Date(doc.date) <= new Date(criteria.dateTo);
            }
            
            return matches;
        });
    },
    
    getByCategory(category) {
        const documents = this.getAll();
        if (category === 'todas') return documents;
        return documents.filter(doc => doc.category === category);
    },
    
    getStats() {
        const documents = this.getAll();
        return {
            total: documents.length,
            tesis: documents.filter(d => d.category === 'tesis').length,
            proyectos: documents.filter(d => d.category === 'proyectos').length,
            investigacion: documents.filter(d => d.category === 'investigacion').length,
            manuales: documents.filter(d => d.category === 'manuales').length,
            articulos: documents.filter(d => d.category === 'articulos').length,
            otros: documents.filter(d => d.category === 'otros').length
        };
    }
};

// Formatear fecha
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Obtener nombre de categoría
function getCategoryName(category) {
    const categories = {
        'tesis': 'Tesis de Grado',
        'proyectos': 'Proyectos',
        'investigacion': 'Investigaciones',
        'manuales': 'Manuales',
        'articulos': 'Artículos',
        'otros': 'Otros'
    };
    return categories[category] || category;
}

// Cargar estadísticas en la página principal
function loadHomeStats() {
    const stats = DocumentManager.getStats();
    
    const totalEl = document.getElementById('totalDocuments');
    const projectsEl = document.getElementById('totalProjects');
    const thesisEl = document.getElementById('totalThesis');
    const researchEl = document.getElementById('totalResearch');
    
    if (totalEl) totalEl.textContent = stats.total;
    if (projectsEl) projectsEl.textContent = stats.proyectos;
    if (thesisEl) thesisEl.textContent = stats.tesis;
    if (researchEl) researchEl.textContent = stats.investigacion;
}

// Cargar documentos recientes en la página principal
function loadRecentDocuments() {
    const container = document.getElementById('recentDocuments');
    if (!container) return;
    
    const documents = DocumentManager.getAll()
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 6);
    
    if (documents.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>No hay documentos disponibles. <a href="login.html">Inicia sesión</a> para agregar documentos.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = documents.map(doc => `
        <div class="document-card" onclick="showDocumentDetails('${doc.id}')">
            <span class="document-category">${getCategoryName(doc.category)}</span>
            <h3>${doc.title}</h3>
            <div class="document-meta">
                <span>👤 ${doc.author}</span>
                ${doc.pages ? `<span>📄 ${doc.pages} páginas</span>` : ''}
            </div>
            <p class="document-description">${doc.description.substring(0, 150)}${doc.description.length > 150 ? '...' : ''}</p>
            <div class="document-footer">
                <span class="document-date">📅 ${formatDate(doc.date)}</span>
                <span style="color: var(--primary-color); font-weight: 600;">Ver más →</span>
            </div>
        </div>
    `).join('');
}

// Mostrar detalles de documento en modal
function showDocumentDetails(id) {
    const doc = DocumentManager.getById(id);
    if (!doc) return;
    
    const modal = document.getElementById('documentModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) return;
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h3>${doc.title}</h3>
        </div>
        <div class="modal-body">
            <div class="modal-info">
                <div class="info-row">
                    <span class="info-label">Categoría</span>
                    <span class="info-value">${getCategoryName(doc.category)}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Autor(es)</span>
                    <span class="info-value">${doc.author}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Fecha de publicación</span>
                    <span class="info-value">${formatDate(doc.date)}</span>
                </div>
                ${doc.pages ? `
                <div class="info-row">
                    <span class="info-label">Número de páginas</span>
                    <span class="info-value">${doc.pages}</span>
                </div>
                ` : ''}
                ${doc.keywords ? `
                <div class="info-row">
                    <span class="info-label">Palabras clave</span>
                    <span class="info-value">${doc.keywords}</span>
                </div>
                ` : ''}
                <div class="info-row">
                    <span class="info-label">Descripción</span>
                    <span class="info-value">${doc.description}</span>
                </div>
                ${doc.url ? `
                <div class="info-row">
                    <span class="info-label">Enlace al documento</span>
                    <span class="info-value"><a href="${doc.url}" target="_blank" style="color: var(--primary-color);">Abrir documento</a></span>
                </div>
                ` : ''}
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

// Cerrar modal
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('documentModal');
    const closeBtn = document.getElementById('closeModal');
    
    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
});

// Inicializar datos de ejemplo si no existen
function initializeSampleData() {
    const documents = DocumentManager.getAll();
    if (documents.length === 0) {
        const sampleDocs = [
            {
                title: 'Sistema de Gestión Académica para Instituciones Educativas',
                author: 'María González, Juan Pérez',
                category: 'tesis',
                date: '2024-06-15',
                pages: 120,
                keywords: 'gestión académica, sistema web, educación',
                description: 'Desarrollo de un sistema web integral para la gestión de procesos académicos en instituciones educativas, incluyendo inscripciones, calificaciones y reportes.',
                url: ''
            },
            {
                title: 'Implementación de Energías Renovables en Comunidades Rurales',
                author: 'Carlos Rodríguez',
                category: 'proyectos',
                date: '2024-05-20',
                pages: 85,
                keywords: 'energía solar, sostenibilidad, comunidades',
                description: 'Proyecto de implementación de paneles solares y sistemas de energía renovable en comunidades rurales, evaluando su impacto económico y ambiental.',
                url: ''
            },
            {
                title: 'Análisis del Impacto de la Tecnología en la Educación Moderna',
                author: 'Ana Martínez, Luis Torres',
                category: 'investigacion',
                date: '2024-04-10',
                pages: 95,
                keywords: 'tecnología educativa, aprendizaje digital, innovación',
                description: 'Investigación sobre cómo las tecnologías digitales están transformando los métodos de enseñanza y aprendizaje en instituciones educativas contemporáneas.',
                url: ''
            }
        ];
        
        sampleDocs.forEach(doc => DocumentManager.add(doc));
    }
}

// Inicializar datos de ejemplo al cargar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSampleData);
} else {
    initializeSampleData();
}
