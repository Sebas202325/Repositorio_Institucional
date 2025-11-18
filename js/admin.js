// Panel de administración

// Proteger la página
protectAdminPage();

// Variables globales
let currentEditId = null;

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    initializeTabs();
    initializeAddForm();
    initializeManageTab();
    loadStats();
});

// Sistema de pestañas
function initializeTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.dataset.tab;
            
            // Remover active de todos
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Activar el seleccionado
            btn.classList.add('active');
            document.getElementById(`${tabName}Tab`).classList.add('active');
            
            // Recargar datos según la pestaña
            if (tabName === 'manage') {
                loadDocumentsTable();
            } else if (tabName === 'stats') {
                loadStats();
            }
        });
    });
}

// Formulario de agregar documento
function initializeAddForm() {
    const form = document.getElementById('addDocumentForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = {
                title: document.getElementById('docTitle').value,
                author: document.getElementById('docAuthor').value,
                category: document.getElementById('docCategory').value,
                date: document.getElementById('docDate').value,
                pages: document.getElementById('docPages').value,
                keywords: document.getElementById('docKeywords').value,
                description: document.getElementById('docDescription').value,
                url: document.getElementById('docUrl').value
            };
            
            // Validar campos requeridos
            if (!formData.title || !formData.author || !formData.category || !formData.date || !formData.description) {
                showNotification('Por favor completa todos los campos requeridos', 'error');
                return;
            }
            
            // Agregar documento
            DocumentManager.add(formData);
            showNotification('Documento agregado exitosamente', 'success');
            form.reset();
            
            // Actualizar estadísticas
            loadStats();
        });
    }
}

// Pestaña de gestión
function initializeManageTab() {
    loadDocumentsTable();
    
    // Filtro de documentos
    const filterInput = document.getElementById('filterDocuments');
    if (filterInput) {
        filterInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            filterDocumentsTable(searchTerm);
        });
    }
}

// Cargar tabla de documentos
function loadDocumentsTable(documents = null) {
    const tbody = document.getElementById('documentsTableBody');
    if (!tbody) return;
    
    const docs = documents || DocumentManager.getAll();
    
    if (docs.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="empty-table">No hay documentos registrados</td></tr>';
        return;
    }
    
    tbody.innerHTML = docs.map(doc => `
        <tr>
            <td>${doc.title}</td>
            <td>${doc.author}</td>
            <td>${getCategoryName(doc.category)}</td>
            <td>${formatDate(doc.date)}</td>
            <td>
                <div class="table-actions">
                    <button class="btn btn-sm btn-primary" onclick="viewDocument('${doc.id}')">Ver</button>
                    <button class="btn btn-sm btn-secondary" onclick="editDocument('${doc.id}')">Editar</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteDocument('${doc.id}')">Eliminar</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Filtrar tabla de documentos
function filterDocumentsTable(searchTerm) {
    const documents = DocumentManager.getAll();
    const filtered = documents.filter(doc => 
        doc.title.toLowerCase().includes(searchTerm) ||
        doc.author.toLowerCase().includes(searchTerm) ||
        getCategoryName(doc.category).toLowerCase().includes(searchTerm)
    );
    loadDocumentsTable(filtered);
}

// Ver documento
function viewDocument(id) {
    showDocumentDetails(id);
}

// Editar documento
function editDocument(id) {
    const doc = DocumentManager.getById(id);
    if (!doc) return;
    
    currentEditId = id;
    
    const modal = document.getElementById('editModal');
    const modalBody = document.getElementById('editModalBody');
    
    if (!modal || !modalBody) return;
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h3>Editar Documento</h3>
        </div>
        <form id="editDocumentForm">
            <div class="form-row">
                <div class="form-group">
                    <label for="editTitle">Título del documento *</label>
                    <input type="text" id="editTitle" required value="${doc.title}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="editAuthor">Autor(es) *</label>
                    <input type="text" id="editAuthor" required value="${doc.author}">
                </div>
                <div class="form-group">
                    <label for="editCategory">Categoría *</label>
                    <select id="editCategory" required>
                        <option value="tesis" ${doc.category === 'tesis' ? 'selected' : ''}>Tesis de Grado</option>
                        <option value="proyectos" ${doc.category === 'proyectos' ? 'selected' : ''}>Proyectos</option>
                        <option value="investigacion" ${doc.category === 'investigacion' ? 'selected' : ''}>Investigaciones</option>
                        <option value="manuales" ${doc.category === 'manuales' ? 'selected' : ''}>Manuales</option>
                        <option value="articulos" ${doc.category === 'articulos' ? 'selected' : ''}>Artículos</option>
                        <option value="otros" ${doc.category === 'otros' ? 'selected' : ''}>Otros</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="editDate">Fecha de publicación *</label>
                    <input type="date" id="editDate" required value="${doc.date}">
                </div>
                <div class="form-group">
                    <label for="editPages">Número de páginas</label>
                    <input type="number" id="editPages" value="${doc.pages || ''}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="editKeywords">Palabras clave</label>
                    <input type="text" id="editKeywords" value="${doc.keywords || ''}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="editDescription">Descripción / Resumen *</label>
                    <textarea id="editDescription" rows="4" required>${doc.description}</textarea>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="editUrl">URL del documento</label>
                    <input type="url" id="editUrl" value="${doc.url || ''}">
                </div>
            </div>
            <div class="form-actions">
                <button type="submit" class="btn btn-primary">Guardar Cambios</button>
                <button type="button" class="btn btn-secondary" onclick="closeEditModal()">Cancelar</button>
            </div>
        </form>
    `;
    
    modal.classList.add('active');
    
    // Manejar envío del formulario de edición
    const editForm = document.getElementById('editDocumentForm');
    editForm.addEventListener('submit', (e) => {
        e.preventDefault();
        saveDocumentChanges();
    });
}

// Guardar cambios del documento
function saveDocumentChanges() {
    const updates = {
        title: document.getElementById('editTitle').value,
        author: document.getElementById('editAuthor').value,
        category: document.getElementById('editCategory').value,
        date: document.getElementById('editDate').value,
        pages: document.getElementById('editPages').value,
        keywords: document.getElementById('editKeywords').value,
        description: document.getElementById('editDescription').value,
        url: document.getElementById('editUrl').value
    };
    
    DocumentManager.update(currentEditId, updates);
    showNotification('Documento actualizado exitosamente', 'success');
    closeEditModal();
    loadDocumentsTable();
    loadStats();
}

// Cerrar modal de edición
function closeEditModal() {
    const modal = document.getElementById('editModal');
    if (modal) {
        modal.classList.remove('active');
    }
    currentEditId = null;
}

// Eliminar documento
function deleteDocument(id) {
    if (confirm('¿Estás seguro de que deseas eliminar este documento?')) {
        DocumentManager.delete(id);
        showNotification('Documento eliminado exitosamente', 'success');
        loadDocumentsTable();
        loadStats();
    }
}

// Cargar estadísticas
function loadStats() {
    const stats = DocumentManager.getStats();
    
    // Actualizar números
    document.getElementById('statTotal').textContent = stats.total;
    document.getElementById('statTesis').textContent = stats.tesis;
    document.getElementById('statProyectos').textContent = stats.proyectos;
    document.getElementById('statInvestigacion').textContent = stats.investigacion;
    document.getElementById('statManuales').textContent = stats.manuales;
    document.getElementById('statArticulos').textContent = stats.articulos;
    
    // Cargar documentos recientes
    loadRecentDocsList();
}

// Cargar lista de documentos recientes
function loadRecentDocsList() {
    const container = document.getElementById('recentDocsList');
    if (!container) return;
    
    const documents = DocumentManager.getAll()
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);
    
    if (documents.length === 0) {
        container.innerHTML = '<p class="empty-state-text">No hay documentos recientes</p>';
        return;
    }
    
    container.innerHTML = documents.map(doc => `
        <div class="document-card" onclick="viewDocument('${doc.id}')">
            <span class="document-category">${getCategoryName(doc.category)}</span>
            <h3>${doc.title}</h3>
            <div class="document-meta">
                <span>👤 ${doc.author}</span>
                <span>📅 ${formatDate(doc.date)}</span>
            </div>
        </div>
    `).join('');
}

// Cerrar modal de edición con botón
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('closeEditModal');
    const modal = document.getElementById('editModal');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeEditModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeEditModal();
            }
        });
    }
});
