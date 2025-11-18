// Página de búsqueda avanzada

document.addEventListener('DOMContentLoaded', () => {
    initializeSearchForm();
});

// Inicializar formulario de búsqueda
function initializeSearchForm() {
    const form = document.getElementById('advancedSearchForm');
    const resetBtn = document.getElementById('resetSearch');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            performAdvancedSearch();
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            form.reset();
            clearSearchResults();
        });
    }
}

// Realizar búsqueda avanzada
function performAdvancedSearch() {
    const criteria = {
        title: document.getElementById('searchTitle').value,
        author: document.getElementById('searchAuthor').value,
        category: document.getElementById('searchCategory').value,
        dateFrom: document.getElementById('searchDateFrom').value,
        dateTo: document.getElementById('searchDateTo').value,
        keywords: document.getElementById('searchKeywords').value,
        description: document.getElementById('searchDescription').value
    };
    
    // Verificar que al menos un criterio esté lleno
    const hasAnyCriteria = Object.values(criteria).some(value => value && value.trim() !== '');
    
    if (!hasAnyCriteria) {
        showNotification('Por favor ingresa al menos un criterio de búsqueda', 'error');
        return;
    }
    
    // Realizar búsqueda
    const results = DocumentManager.search(criteria);
    displaySearchResults(results);
}

// Mostrar resultados de búsqueda
function displaySearchResults(results) {
    const container = document.getElementById('searchResults');
    const countElement = document.getElementById('searchResultsCount');
    
    if (!container) return;
    
    // Actualizar contador
    if (countElement) {
        countElement.textContent = results.length;
    }
    
    // Verificar si hay resultados
    if (results.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🔍</div>
                <h3>No se encontraron resultados</h3>
                <p>No hay documentos que coincidan con los criterios de búsqueda especificados.</p>
                <p>Intenta modificar los filtros o usar términos más generales.</p>
            </div>
        `;
        return;
    }
    
    // Mostrar resultados
    container.innerHTML = results.map(doc => `
        <div class="document-card" onclick="showDocumentDetails('${doc.id}')">
            <span class="document-category">${getCategoryName(doc.category)}</span>
            <h3>${doc.title}</h3>
            <div class="document-meta">
                <span>👤 ${doc.author}</span>
                ${doc.pages ? `<span>📄 ${doc.pages} páginas</span>` : ''}
            </div>
            <p class="document-description">${doc.description.substring(0, 200)}${doc.description.length > 200 ? '...' : ''}</p>
            ${doc.keywords ? `<p style="font-size: 0.875rem; color: var(--gray-600); margin-top: 0.5rem;">🏷️ ${doc.keywords}</p>` : ''}
            <div class="document-footer">
                <span class="document-date">📅 ${formatDate(doc.date)}</span>
                <span style="color: var(--primary-color); font-weight: 600;">Ver detalles →</span>
            </div>
        </div>
    `).join('');
}

// Limpiar resultados de búsqueda
function clearSearchResults() {
    const container = document.getElementById('searchResults');
    const countElement = document.getElementById('searchResultsCount');
    
    if (countElement) {
        countElement.textContent = '0';
    }
    
    if (container) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🔍</div>
                <h3>Realiza una búsqueda</h3>
                <p>Utiliza los filtros anteriores para encontrar documentos específicos</p>
            </div>
        `;
    }
}
