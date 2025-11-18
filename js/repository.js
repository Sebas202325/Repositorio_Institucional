// Página de repositorio

let currentPage = 1;
const itemsPerPage = 10;
let currentDocuments = [];
let currentCategory = 'todas';
let currentSort = 'recent';

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    initializeFilters();
    initializePagination();
    loadDocuments();
    
    // Verificar si hay categoría en la URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('categoria');
    if (category) {
        currentCategory = category;
        const radio = document.querySelector(`input[name="category"][value="${category}"]`);
        if (radio) radio.checked = true;
    }
    
    loadDocuments();
});

// Inicializar filtros
function initializeFilters() {
    // Búsqueda rápida
    const searchInput = document.getElementById('quickSearch');
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performQuickSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performQuickSearch();
            }
        });
    }
    
    // Filtros de categoría
    const categoryRadios = document.querySelectorAll('input[name="category"]');
    categoryRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentCategory = e.target.value;
            currentPage = 1;
            loadDocuments();
        });
    });
    
    // Ordenamiento
    const sortSelect = document.getElementById('sortBy');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            loadDocuments();
        });
    }
    
    // Limpiar filtros
    const clearBtn = document.getElementById('clearFilters');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearFilters);
    }
    
    // Toggle filtros en móvil
    const toggleBtn = document.getElementById('toggleFilters');
    const sidebar = document.querySelector('.filters-sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }
}

// Búsqueda rápida
function performQuickSearch() {
    const searchTerm = document.getElementById('quickSearch').value;
    if (searchTerm.trim()) {
        currentDocuments = DocumentManager.search({ title: searchTerm });
        currentPage = 1;
        displayDocuments();
    } else {
        loadDocuments();
    }
}

// Limpiar filtros
function clearFilters() {
    document.getElementById('quickSearch').value = '';
    document.querySelector('input[name="category"][value="todas"]').checked = true;
    document.getElementById('sortBy').value = 'recent';
    currentCategory = 'todas';
    currentSort = 'recent';
    currentPage = 1;
    loadDocuments();
}

// Cargar documentos
function loadDocuments() {
    let documents = DocumentManager.getByCategory(currentCategory);
    
    // Ordenar documentos
    documents = sortDocuments(documents, currentSort);
    
    currentDocuments = documents;
    displayDocuments();
}

// Ordenar documentos
function sortDocuments(documents, sortType) {
    const sorted = [...documents];
    
    switch (sortType) {
        case 'recent':
            return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        case 'oldest':
            return sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        case 'title-asc':
            return sorted.sort((a, b) => a.title.localeCompare(b.title));
        case 'title-desc':
            return sorted.sort((a, b) => b.title.localeCompare(a.title));
        case 'author':
            return sorted.sort((a, b) => a.author.localeCompare(b.author));
        default:
            return sorted;
    }
}

// Mostrar documentos
function displayDocuments() {
    const container = document.getElementById('documentsList');
    const resultsCount = document.getElementById('resultsCount');
    
    if (!container) return;
    
    // Actualizar contador
    if (resultsCount) {
        resultsCount.textContent = currentDocuments.length;
    }
    
    // Verificar si hay documentos
    if (currentDocuments.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📚</div>
                <h3>No se encontraron documentos</h3>
                <p>No hay documentos que coincidan con los criterios de búsqueda.</p>
                <button class="btn btn-primary" onclick="clearFilters()">Limpiar Filtros</button>
            </div>
        `;
        updatePagination(0);
        return;
    }
    
    // Calcular paginación
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedDocs = currentDocuments.slice(startIndex, endIndex);
    
    // Mostrar documentos
    container.innerHTML = paginatedDocs.map(doc => `
        <div class="document-card" onclick="showDocumentDetails('${doc.id}')">
            <span class="document-category">${getCategoryName(doc.category)}</span>
            <h3>${doc.title}</h3>
            <div class="document-meta">
                <span>👤 ${doc.author}</span>
                ${doc.pages ? `<span>📄 ${doc.pages} páginas</span>` : ''}
            </div>
            <p class="document-description">${doc.description.substring(0, 200)}${doc.description.length > 200 ? '...' : ''}</p>
            <div class="document-footer">
                <span class="document-date">📅 ${formatDate(doc.date)}</span>
                <span style="color: var(--primary-color); font-weight: 600;">Ver detalles →</span>
            </div>
        </div>
    `).join('');
    
    // Actualizar paginación
    updatePagination(currentDocuments.length);
}

// Inicializar paginación
function initializePagination() {
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                displayDocuments();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(currentDocuments.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                displayDocuments();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }
}

// Actualizar paginación
function updatePagination(totalItems) {
    const pagination = document.getElementById('pagination');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    const pageInfo = document.getElementById('pageInfo');
    
    if (!pagination) return;
    
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    if (totalPages <= 1) {
        pagination.style.display = 'none';
        return;
    }
    
    pagination.style.display = 'flex';
    
    if (prevBtn) {
        prevBtn.disabled = currentPage === 1;
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentPage === totalPages;
    }
    
    if (pageInfo) {
        pageInfo.textContent = `Página ${currentPage} de ${totalPages}`;
    }
}
