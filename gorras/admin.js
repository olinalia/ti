// Summit Caps - Panel de Administración Frontend
// Sistema completo de gestión sin backend

class SummitCapsAdmin {
    constructor() {
        this.caps = [];
        this.settings = {
            whatsappNumber: '52557541088695',
            whatsappMessage: 'Hola, quiero consultar sobre la gorra',
            basePrice: 29.99,
            autoSave: true
        };
        this.activityLog = [];
        this.currentEditingCap = null;
        
        this.init();
    }

    init() {
        this.loadData();
        this.initializeEventListeners();
        this.updateDashboard();
        this.renderCaps();
        this.loadSettings();
        this.initializeLucide();
        
        console.log('🧢 Summit Caps Admin - Panel de administración inicializado');
    }

    initializeLucide() {
        // Inicializar iconos de Lucide
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    // Sistema de almacenamiento local
    saveData() {
        try {
            const data = {
                caps: this.caps,
                settings: this.settings,
                activityLog: this.activityLog,
                lastUpdate: new Date().toISOString()
            };
            
            localStorage.setItem('summitCapsData', JSON.stringify(data));
            localStorage.setItem('summitCapsBackup', JSON.stringify(data));
            
            this.logActivity('Datos guardados automáticamente');
            console.log('✅ Datos guardados en localStorage');
        } catch (error) {
            console.error('❌ Error al guardar datos:', error);
            this.showNotification('Error al guardar datos', 'error');
        }
    }

    loadData() {
        try {
            const savedData = localStorage.getItem('summitCapsData');
            if (savedData) {
                const data = JSON.parse(savedData);
                this.caps = data.caps || [];
                this.settings = { ...this.settings, ...data.settings };
                this.activityLog = data.activityLog || [];
                
                console.log('✅ Datos cargados desde localStorage');
            } else {
                // Si no hay datos, crear datos iniciales
                this.createInitialData();
            }
        } catch (error) {
            console.error('❌ Error al cargar datos:', error);
            this.createInitialData();
        }
    }

    createInitialData() {
        // Crear datos iniciales si no existen
        this.caps = [];
        for (let i = 1; i <= 10; i++) {
            this.caps.push({
                id: i,
                name: `Gorra Ejemplo ${i}`,
                description: 'Descripción de ejemplo para esta gorra premium',
                price: 29.99 + (i * 5),
                image: `ftosgorras/gorra-${i.toString().padStart(2, '0')}.jpeg`,
                featured: i <= 3,
                createdAt: new Date().toISOString()
            });
        }
        this.saveData();
        console.log('✅ Datos iniciales creados');
    }

    // Sistema de actividad
    logActivity(action) {
        const activity = {
            action,
            timestamp: new Date().toISOString(),
            user: 'Admin'
        };
        
        this.activityLog.unshift(activity);
        
        // Mantener solo las últimas 50 actividades
        if (this.activityLog.length > 50) {
            this.activityLog = this.activityLog.slice(0, 50);
        }
        
        if (this.settings.autoSave) {
            this.saveData();
        }
        
        this.updateActivityDisplay();
    }

    updateActivityDisplay() {
        const activityContainer = document.getElementById('recentActivity');
        if (!activityContainer) return;
        
        if (this.activityLog.length === 0) {
            activityContainer.innerHTML = '<p class="text-gray-500 text-sm">No hay actividad reciente</p>';
            return;
        }
        
        const recentActivities = this.activityLog.slice(0, 5);
        activityContainer.innerHTML = recentActivities.map(activity => `
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div class="flex items-center space-x-3">
                    <i data-lucide="activity" class="w-4 h-4 text-gray-400"></i>
                    <span class="text-sm text-gray-700">${activity.action}</span>
                </div>
                <span class="text-xs text-gray-500">${this.formatDate(activity.timestamp)}</span>
            </div>
        `).join('');
        
        // Re-inicializar iconos
        this.initializeLucide();
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        
        if (diffMins < 1) return 'Ahora';
        if (diffMins < 60) return `Hace ${diffMins} min`;
        if (diffMins < 1440) return `Hace ${Math.floor(diffMins / 60)} h`;
        return date.toLocaleDateString('es-ES');
    }

    // Dashboard
    updateDashboard() {
        document.getElementById('totalCaps').textContent = this.caps.length;
        
        const avgPrice = this.caps.length > 0 
            ? this.caps.reduce((sum, cap) => sum + cap.price, 0) / this.caps.length 
            : 0;
        document.getElementById('avgPrice').textContent = `$${avgPrice.toFixed(2)}`;
        
        const featuredCount = this.caps.filter(cap => cap.featured).length;
        document.getElementById('featuredCaps').textContent = featuredCount;
        
        const lastUpdate = localStorage.getItem('summitCapsData') 
            ? JSON.parse(localStorage.getItem('summitCapsData')).lastUpdate
            : null;
        document.getElementById('lastUpdate').textContent = lastUpdate 
            ? this.formatDate(lastUpdate)
            : 'Nunca';
    }

    // Gestión de gorras
    renderCaps(filter = 'all', search = '') {
        const grid = document.getElementById('capsGrid');
        if (!grid) return;
        
        let filteredCaps = this.caps;
        
        // Aplicar filtro
        if (filter === 'featured') {
            filteredCaps = filteredCaps.filter(cap => cap.featured);
        } else if (filter === 'normal') {
            filteredCaps = filteredCaps.filter(cap => !cap.featured);
        }
        
        // Aplicar búsqueda
        if (search) {
            filteredCaps = filteredCaps.filter(cap => 
                cap.name.toLowerCase().includes(search.toLowerCase()) ||
                cap.description.toLowerCase().includes(search.toLowerCase())
            );
        }
        
        if (filteredCaps.length === 0) {
            grid.innerHTML = `
                <div class="col-span-full text-center py-12">
                    <i data-lucide="package" class="w-12 h-12 text-gray-300 mx-auto mb-4"></i>
                    <p class="text-gray-500">No se encontraron gorras</p>
                </div>
            `;
            this.initializeLucide();
            return;
        }
        
        grid.innerHTML = filteredCaps.map(cap => `
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden card-hover">
                <div class="aspect-square bg-gray-100 relative">
                    ${cap.image ? `
                        <img src="${cap.image}" alt="${cap.name}" class="w-full h-full object-cover" 
                             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <div class="w-full h-full flex items-center justify-center bg-gray-100" style="display: none;">
                            <i data-lucide="image" class="w-8 h-8 text-gray-400"></i>
                        </div>
                    ` : `
                        <div class="w-full h-full flex items-center justify-center bg-gray-100">
                            <i data-lucide="image" class="w-8 h-8 text-gray-400"></i>
                        </div>
                    `}
                    ${cap.featured ? '<div class="absolute top-2 right-2 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold">Destacada</div>' : ''}
                </div>
                <div class="p-4">
                    <h3 class="font-semibold text-gray-900 mb-1 truncate">${cap.name}</h3>
                    <p class="text-sm text-gray-500 mb-2 line-clamp-2">${cap.description}</p>
                    <div class="flex items-center justify-between">
                        <span class="text-lg font-bold text-indigo-600">$${cap.price.toFixed(2)}</span>
                        <div class="flex space-x-1">
                            <button onclick="admin.editCap(${cap.id})" class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                <i data-lucide="edit" class="w-4 h-4"></i>
                            </button>
                            <button onclick="admin.deleteCap(${cap.id})" class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                <i data-lucide="trash-2" class="w-4 h-4"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
        
        this.initializeLucide();
    }

    // Agregar gorra
    addCap(capData) {
        const newCap = {
            id: Date.now(),
            ...capData,
            createdAt: new Date().toISOString()
        };
        
        this.caps.unshift(newCap);
        this.saveData();
        this.updateDashboard();
        this.renderCaps();
        this.logActivity(`Gorra agregada: ${newCap.name}`);
        this.showNotification('Gorra agregada exitosamente', 'success');
    }

    // Editar gorra
    editCap(id) {
        const cap = this.caps.find(c => c.id === id);
        if (!cap) return;
        
        this.currentEditingCap = cap;
        
        // Llenar formulario
        document.getElementById('editCapId').value = cap.id;
        document.getElementById('editCapName').value = cap.name;
        document.getElementById('editCapDescription').value = cap.description;
        document.getElementById('editCapPrice').value = cap.price;
        document.getElementById('editCapFeatured').checked = cap.featured;
        
        // Mostrar imagen actual
        const preview = document.querySelector('#editCapModal .image-preview');
        if (cap.image) {
            preview.style.backgroundImage = `url(${cap.image})`;
            preview.classList.add('has-image');
        }
        
        // Mostrar modal
        document.getElementById('editCapModal').classList.remove('hidden');
    }

    updateCap(id, capData) {
        const index = this.caps.findIndex(c => c.id === id);
        if (index === -1) return;
        
        this.caps[index] = {
            ...this.caps[index],
            ...capData,
            updatedAt: new Date().toISOString()
        };
        
        this.saveData();
        this.updateDashboard();
        this.renderCaps();
        this.logActivity(`Gorra actualizada: ${capData.name}`);
        this.showNotification('Gorra actualizada exitosamente', 'success');
    }

    // Eliminar gorra
    deleteCap(id) {
        const cap = this.caps.find(c => c.id === id);
        if (!cap) return;
        
        if (confirm(`¿Estás seguro de eliminar "${cap.name}"? Esta acción no se puede deshacer.`)) {
            this.caps = this.caps.filter(c => c.id !== id);
            this.saveData();
            this.updateDashboard();
            this.renderCaps();
            this.logActivity(`Gorra eliminada: ${cap.name}`);
            this.showNotification('Gorra eliminada exitosamente', 'success');
        }
    }

    // Configuración
    saveSettings() {
        this.settings.whatsappNumber = document.getElementById('whatsappNumber').value;
        this.settings.whatsappMessage = document.getElementById('whatsappMessage').value;
        this.settings.basePrice = parseFloat(document.getElementById('basePrice').value);
        this.settings.autoSave = document.getElementById('autoSave').checked;
        
        this.saveData();
        this.logActivity('Configuración actualizada');
        this.showNotification('Configuración guardada exitosamente', 'success');
    }

    loadSettings() {
        document.getElementById('whatsappNumber').value = this.settings.whatsappNumber;
        document.getElementById('whatsappMessage').value = this.settings.whatsappMessage;
        document.getElementById('basePrice').value = this.settings.basePrice;
        document.getElementById('autoSave').checked = this.settings.autoSave;
    }

    // Importar/Exportar
    exportData() {
        const data = {
            caps: this.caps,
            settings: this.settings,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `summit-caps-data-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.logActivity('Datos exportados');
        this.showNotification('Datos exportados exitosamente', 'success');
    }

    importData() {
        document.getElementById('importFile').click();
    }

    handleImport(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                if (data.caps && Array.isArray(data.caps)) {
                    this.caps = data.caps;
                }
                
                if (data.settings) {
                    this.settings = { ...this.settings, ...data.settings };
                }
                
                this.saveData();
                this.updateDashboard();
                this.renderCaps();
                this.loadSettings();
                
                this.logActivity('Datos importados');
                this.showNotification('Datos importados exitosamente', 'success');
            } catch (error) {
                console.error('Error al importar:', error);
                this.showNotification('Error al importar datos', 'error');
            }
        };
        
        reader.readAsText(file);
        event.target.value = ''; // Reset input
    }

    backupData() {
        const backup = {
            caps: this.caps,
            settings: this.settings,
            activityLog: this.activityLog,
            backupDate: new Date().toISOString()
        };
        
        localStorage.setItem('summitCapsBackup', JSON.stringify(backup));
        this.logActivity('Backup creado');
        this.showNotification('Backup creado exitosamente', 'success');
    }

    resetAllData() {
        if (confirm('¿Estás seguro de restablecer todos los datos? Esta acción eliminará todo el catálogo y configuración.')) {
            localStorage.removeItem('summitCapsData');
            localStorage.removeItem('summitCapsBackup');
            
            this.caps = [];
            this.settings = {
                whatsappNumber: '52557541088695',
                whatsappMessage: 'Hola, quiero consultar sobre la gorra',
                basePrice: 29.99,
                autoSave: true
            };
            this.activityLog = [];
            
            this.createInitialData();
            this.updateDashboard();
            this.renderCaps();
            this.loadSettings();
            
            this.logActivity('Todos los datos restablecidos');
            this.showNotification('Datos restablecidos exitosamente', 'success');
        }
    }

    // Utilidades
    showNotification(message, type = 'info') {
        // Crear notificación
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 translate-x-full`;
        
        const colors = {
            success: 'bg-green-500 text-white',
            error: 'bg-red-500 text-white',
            info: 'bg-blue-500 text-white',
            warning: 'bg-yellow-500 text-white'
        };
        
        notification.className += ` ${colors[type]}`;
        notification.innerHTML = `
            <div class="flex items-center space-x-2">
                <i data-lucide="${type === 'success' ? 'check-circle' : type === 'error' ? 'x-circle' : 'info'}" class="w-5 h-5"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        this.initializeLucide();
        
        // Animar entrada
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Remover después de 3 segundos
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Event listeners
    initializeEventListeners() {
        // Formulario agregar gorra
        document.getElementById('addCapForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const capData = {
                name: document.getElementById('capName').value,
                description: document.getElementById('capDescription').value,
                price: parseFloat(document.getElementById('capPrice').value),
                featured: document.getElementById('capFeatured').checked,
                image: document.getElementById('imageInput').dataset.imageUrl || ''
            };
            
            this.addCap(capData);
            resetForm();
        });
        
        // Formulario editar gorra
        document.getElementById('editCapForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const id = parseInt(document.getElementById('editCapId').value);
            const capData = {
                name: document.getElementById('editCapName').value,
                description: document.getElementById('editCapDescription').value,
                price: parseFloat(document.getElementById('editCapPrice').value),
                featured: document.getElementById('editCapFeatured').checked,
                image: document.getElementById('editImageInput').dataset.imageUrl || this.currentEditingCap.image
            };
            
            this.updateCap(id, capData);
            closeEditModal();
        });
        
        // Búsqueda y filtros
        document.getElementById('searchCaps')?.addEventListener('input', (e) => {
            const filter = document.getElementById('filterCaps').value;
            this.renderCaps(filter, e.target.value);
        });
        
        document.getElementById('filterCaps')?.addEventListener('change', (e) => {
            const search = document.getElementById('searchCaps').value;
            this.renderCaps(e.target.value, search);
        });
    }
}

// Funciones globales para el HTML
let admin;

function showSection(sectionId) {
    // Ocultar todas las secciones
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostrar sección seleccionada
    document.getElementById(sectionId).classList.add('active');
    
    // Actualizar navegación
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    event.target.closest('.nav-item').classList.add('active');
    
    // Actualizar dashboard si es necesario
    if (sectionId === 'dashboard') {
        admin.updateDashboard();
    }
}

function previewImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
        admin.showNotification('La imagen no puede ser mayor a 5MB', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
        const preview = event.target.parentElement;
        preview.style.backgroundImage = `url(${e.target.result})`;
        preview.classList.add('has-image');
        
        // Guardar como base64 para uso temporal
        event.target.dataset.imageUrl = e.target.result;
    };
    reader.readAsDataURL(file);
}

function previewEditImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
        admin.showNotification('La imagen no puede ser mayor a 5MB', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
        const preview = event.target.parentElement;
        preview.style.backgroundImage = `url(${e.target.result})`;
        preview.classList.add('has-image');
        
        // Guardar como base64 para uso temporal
        event.target.dataset.imageUrl = e.target.result;
    };
    reader.readAsDataURL(file);
}

function resetForm() {
    document.getElementById('addCapForm').reset();
    const preview = document.querySelector('#add-cap .image-preview');
    preview.style.backgroundImage = '';
    preview.classList.remove('has-image');
    delete document.getElementById('imageInput').dataset.imageUrl;
}

function closeEditModal() {
    document.getElementById('editCapModal').classList.add('hidden');
    const preview = document.querySelector('#editCapModal .image-preview');
    preview.style.backgroundImage = '';
    preview.classList.remove('has-image');
    delete document.getElementById('editImageInput').dataset.imageUrl;
    admin.currentEditingCap = null;
}

function saveSettings() {
    admin.saveSettings();
}

function exportData() {
    admin.exportData();
}

function importData() {
    admin.importData();
}

function handleImport(event) {
    admin.handleImport(event);
}

function backupData() {
    admin.backupData();
}

function resetAllData() {
    admin.resetAllData();
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    admin = new SummitCapsAdmin();
});

// Exponer funciones globalmente
window.admin = admin;
window.showSection = showSection;
window.previewImage = previewImage;
window.previewEditImage = previewEditImage;
window.resetForm = resetForm;
window.closeEditModal = closeEditModal;
window.saveSettings = saveSettings;
window.exportData = exportData;
window.importData = importData;
window.handleImport = handleImport;
window.backupData = backupData;
window.resetAllData = resetAllData;
