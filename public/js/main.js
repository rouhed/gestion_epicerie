

// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser toutes les fonctionnalités
    initializeApp();
});

// Fonction principale d'initialisation
function initializeApp() {
    initializeAnimations();
    initializeFormValidation();
    initializeNotifications();
    initializeTooltips();
    initializeMobileMenu();
    initializeTableFeatures();
    initializeModals();
    console.log('🚀 Épicerie HOUSSEN - Application initialisée avec succès!');
}

// === ANIMATIONS ===
function initializeAnimations() {
    // Animation au scroll pour les éléments
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observer tous les éléments avec la classe 'animate-on-scroll'
    document.querySelectorAll('.card, .stat-card, .table-row').forEach(el => {
        observer.observe(el);
    });
}

// === VALIDATION DES FORMULAIRES ===
function initializeFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
                showNotification('Veuillez corriger les erreurs dans le formulaire', 'error');
            }
        });

        // Validation en temps réel
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.getAttribute('name');
    let isValid = true;
    let errorMessage = '';

    // Effacer les erreurs précédentes
    clearFieldError(field);

    // Validation des champs requis
    if (field.hasAttribute('required') && !value) {
        errorMessage = 'Ce champ est obligatoire';
        isValid = false;
    }

    // Validations spécifiques
    switch(fieldName) {
        case 'nom':
            if (value && value.length < 2) {
                errorMessage = 'Le nom doit contenir au moins 2 caractères';
                isValid = false;
            }
            break;
        
        case 'prix':
            if (value && (isNaN(value) || parseFloat(value) <= 0)) {
                errorMessage = 'Le prix doit être un nombre positif';
                isValid = false;
            }
            break;
            
        case 'quantite_stock':
            if (value && (isNaN(value) || parseInt(value) < 0)) {
                errorMessage = 'La quantité doit être un nombre positif ou zéro';
                isValid = false;
            }
            break;
    }

    if (!isValid) {
        showFieldError(field, errorMessage);
    }

    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('border-red-500', 'bg-red-50');
    
    // Créer ou mettre à jour le message d'erreur
    let errorDiv = field.parentNode.querySelector('.error-message');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'error-message text-red-500 text-sm mt-1';
        field.parentNode.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
}

function clearFieldError(field) {
    field.classList.remove('border-red-500', 'bg-red-50');
    const errorDiv = field.parentNode.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// === SYSTÈME DE NOTIFICATIONS ===
function initializeNotifications() {
    // Vérifier s'il y a des messages Flash ou de succès à afficher
    const urlParams = new URLSearchParams(window.location.search);
    const success = urlParams.get('success');
    const error = urlParams.get('error');
    
    if (success) {
        showNotification('Opération réussie!', 'success');
    }
    if (error) {
        showNotification('Une erreur est survenue', 'error');
    }
}

function showNotification(message, type = 'success', duration = 4000) {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());

    // Créer la nouvelle notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button onclick="this.parentNode.parentNode.remove()" class="ml-4 text-white hover:text-gray-200">
                ✕
            </button>
        </div>
    `;

    document.body.appendChild(notification);

    // Afficher la notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Masquer automatiquement
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

// === TOOLTIPS ===
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltipText = this.getAttribute('data-tooltip');
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip-popup';
            tooltip.textContent = tooltipText;
            tooltip.style.cssText = `
                position: absolute;
                background: #374151;
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                z-index: 1000;
                pointer-events: none;
                transform: translate(-50%, -100%);
                margin-top: -8px;
            `;
            
            this.appendChild(tooltip);
            
            // Positionner le tooltip
            const rect = this.getBoundingClientRect();
            tooltip.style.left = '50%';
            tooltip.style.top = '0';
        });
        
        element.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.tooltip-popup');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
}

// === MENU MOBILE ===
function initializeMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            
            // Animer l'icône hamburger
            const icon = this.querySelector('svg');
            if (icon) {
                icon.classList.toggle('rotate-90');
            }
        });
    }
}

// === FONCTIONNALITÉS DES TABLEAUX ===
function initializeTableFeatures() {
    // Recherche dans les tableaux
    const searchInput = document.getElementById('table-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const filter = this.value.toLowerCase();
            const tableRows = document.querySelectorAll('tbody tr');
            
            tableRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(filter) ? '' : 'none';
            });
        });
    }

    // Tri des colonnes
    const sortableHeaders = document.querySelectorAll('[data-sortable]');
    sortableHeaders.forEach(header => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', function() {
            sortTable(this);
        });
    });
}

function sortTable(header) {
    const table = header.closest('table');
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    const columnIndex = header.cellIndex;
    const isAsc = header.classList.contains('sort-asc');
    
    // Supprimer les classes de tri existantes
    header.parentNode.querySelectorAll('th').forEach(th => {
        th.classList.remove('sort-asc', 'sort-desc');
    });
    
    // Ajouter la nouvelle classe de tri
    header.classList.add(isAsc ? 'sort-desc' : 'sort-asc');
    
    // Trier les lignes
    rows.sort((a, b) => {
        const aValue = a.cells[columnIndex].textContent.trim();
        const bValue = b.cells[columnIndex].textContent.trim();
        
        // Essayer de comparer comme nombres
        const aNum = parseFloat(aValue.replace(/[^\d.-]/g, ''));
        const bNum = parseFloat(bValue.replace(/[^\d.-]/g, ''));
        
        if (!isNaN(aNum) && !isNaN(bNum)) {
            return isAsc ? bNum - aNum : aNum - bNum;
        }
        
        // Comparer comme chaînes
        return isAsc ? bValue.localeCompare(aValue) : aValue.localeCompare(bValue);
    });
    
    // Réorganiser les lignes dans le DOM
    rows.forEach(row => tbody.appendChild(row));
}

// === MODALES ===
function initializeModals() {
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modals = document.querySelectorAll('.modal-overlay');
    
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            const modalId = this.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                openModal(modal);
            }
        });
    });
    
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this);
            }
        });
        
        const closeButton = modal.querySelector('.modal-close');
        if (closeButton) {
            closeButton.addEventListener('click', function() {
                closeModal(modal);
            });
        }
    });
}

function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// === FONCTIONS UTILITAIRES ===

// Formater les prix
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'MGA',
        minimumFractionDigits: 0
    }).format(price);
}

// Confirmation de suppression
function confirmDelete(productName) {
    return confirm(`Êtes-vous sûr de vouloir supprimer le produit "${productName}" ?\n\nCette action est irréversible.`);
}

// Impression de la liste des produits
function printProductList() {
    window.print();
}

// Exportation des données (simulation)
function exportData(format) {
    showNotification(`Export ${format.toUpperCase()} en cours...`, 'success');
    // Ici on pourrait implémenter l'export réel
    setTimeout(() => {
        showNotification(`Export ${format.toUpperCase()} terminé!`, 'success');
    }, 2000);
}

// Sauvegarde automatique des formulaires
function setupAutoSave() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const formId = form.id || 'default-form';
        
        // Restaurer les données sauvegardées
        const savedData = localStorage.getItem(`form-${formId}`);
        if (savedData) {
            const data = JSON.parse(savedData);
            Object.keys(data).forEach(key => {
                const field = form.querySelector(`[name="${key}"]`);
                if (field) {
                    field.value = data[key];
                }
            });
        }
        
        // Sauvegarder automatiquement
        form.addEventListener('input', function() {
            const formData = new FormData(form);
            const data = {};
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }
            localStorage.setItem(`form-${formId}`, JSON.stringify(data));
        });
        
        // Nettoyer après soumission
        form.addEventListener('submit', function() {
            localStorage.removeItem(`form-${formId}`);
        });
    });
}

// Mise à jour des statistiques en temps réel
function updateStats() {
    const statElements = document.querySelectorAll('[data-stat]');
    
    statElements.forEach(element => {
        const statType = element.getAttribute('data-stat');
        // Ici on pourrait faire un appel AJAX pour récupérer les stats
        // Pour le moment, on simule juste une mise à jour
        element.classList.add('pulse-hover');
        setTimeout(() => {
            element.classList.remove('pulse-hover');
        }, 600);
    });
}

// Gestion des raccourcis clavier
document.addEventListener('keydown', function(e) {
    // Ctrl+N pour nouveau produit
    if (e.ctrlKey && e.key === 'n') {
        e.preventDefault();
        window.location.href = '/formulaire';
    }
    
    // Ctrl+P pour imprimer
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        printProductList();
    }
    
    // Échap pour fermer les modales
    if (e.key === 'Escape') {
        const activeModal = document.querySelector('.modal-overlay.active');
        if (activeModal) {
            closeModal(activeModal);
        }
    }
});

// Initialiser la sauvegarde automatique
setupAutoSave();

// Mettre à jour les statistiques périodiquement
setInterval(updateStats, 30000); // Toutes les 30 secondes

// Affichage de l'état de connexion
window.addEventListener('online', function() {
    showNotification('Connexion rétablie', 'success', 2000);
});

window.addEventListener('offline', function() {
    showNotification('Connexion perdue - Mode hors ligne', 'warning', 3000);
});

// Log des erreurs JavaScript
window.addEventListener('error', function(e) {
    console.error('Erreur JavaScript:', e.error);
    showNotification('Une erreur technique est survenue', 'error');
});

// Performance monitoring (simple)
window.addEventListener('load', function() {
    const loadTime = performance.now();
    console.log(`⚡ Page chargée en ${Math.round(loadTime)}ms`);
    
    if (loadTime > 3000) {
        console.warn('⚠️ Temps de chargement élevé détecté');
    }
});