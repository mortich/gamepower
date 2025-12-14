// ClassiAD - Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    initializeLikes();
    initializeGallery();
    initializeLoadMore();
    initializeSearchFilter();
    initializeContactModal();
    initializePhoneToggle();
    initializeScrollAnimations();
    initializeFilterButtons();
});

// ========== LIKE/HEART FUNCTIONALITY ==========
function initializeLikes() {
    const badges = document.querySelectorAll('.listing-badge, .btn-outline-danger');
    
    badges.forEach(badge => {
        badge.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('liked');
            
            // Animate the heart
            const heartIcon = this.querySelector('i');
            if (this.classList.contains('liked')) {
                heartIcon.classList.remove('far');
                heartIcon.classList.add('fas');
                this.style.background = '#FF6B6B';
                this.style.color = 'white';
                
                // Show toast notification
                showToast('Додано в улюблене ❤️');
            } else {
                heartIcon.classList.add('far');
                heartIcon.classList.remove('fas');
                this.style.background = 'white';
                this.style.color = '#FF6B6B';
                
                // Show toast notification
                showToast('Видалено з улюбленого');
            }
        });
    });
}

// ========== IMAGE GALLERY SLIDER ==========
function initializeGallery() {
    const galleryImages = document.querySelectorAll('.gallery-item');
    const mainImage = document.getElementById('mainGalleryImg');
    
    if (!galleryImages.length || !mainImage) return;
    
    // Add click listeners to gallery items
    galleryImages.forEach((img, index) => {
        img.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add animation
            mainImage.style.opacity = '0';
            setTimeout(() => {
                mainImage.src = this.src.replace('w=300&h=250', 'w=500&h=400');
                mainImage.style.opacity = '1';
            }, 200);
            
            // Highlight selected image
            galleryImages.forEach(i => i.style.border = 'none');
            this.style.border = '3px solid #667eea';
        });
        
        // Add hover effects
        img.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
        });
        
        img.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Auto slide every 5 seconds
    let currentIndex = 0;
    setInterval(() => {
        if (galleryImages.length > 0) {
            currentIndex = (currentIndex + 1) % galleryImages.length;
            galleryImages[currentIndex].click();
        }
    }, 5000);
}

// ========== LOAD MORE FUNCTIONALITY ==========
function initializeLoadMore() {
    const loadMoreBtn = document.querySelector('.btn-outline-secondary:has(.fas-chevron-down)');
    
    if (!loadMoreBtn) return;
    
    loadMoreBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Show loading state
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Завантаження...';
        this.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Create mock new listings
            const mockListings = [
                {
                    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop',
                    price: '15 000 грн',
                    title: 'Ноутбук HP Pavilion 15',
                    location: 'Київ, Дніпровський р-н',
                    time: '12 годин тому'
                },
                {
                    image: 'https://images.unsplash.com/photo-1517694712202-14819c9cb5c7?w=400&h=300&fit=crop',
                    price: '22 500 грн',
                    title: 'Lenovo Legion - для ігор',
                    location: 'Київ, Печерський р-н',
                    time: '1 день тому'
                },
                {
                    image: 'https://images.unsplash.com/photo-1588872657840-790ff3bde08c?w=400&h=300&fit=crop',
                    price: '11 000 грн',
                    title: 'ASUS VivoBook 15',
                    location: 'Київ, Оболонський р-н',
                    time: '2 дні тому'
                }
            ];
            
            // Add new listings to DOM
            const resultsRow = document.querySelector('.row');
            if (resultsRow) {
                mockListings.forEach((listing, index) => {
                    setTimeout(() => {
                        const col = createListingElement(listing);
                        resultsRow.insertBefore(col, loadMoreBtn.closest('.row').querySelector('.col-12, .text-center'));
                        col.style.animation = 'fadeInUp 0.5s ease forwards';
                    }, index * 100);
                });
            }
            
            // Reset button
            this.innerHTML = originalText;
            this.disabled = false;
            
            showToast('Завантажено 3 нові об\'яви!');
        }, 1500);
    });
}

function createListingElement(data) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4 mb-4';
    col.innerHTML = `
        <a href="listing-detail.html" class="listing-card text-decoration-none">
            <div class="listing-image">
                <img src="${data.image}" alt="${data.title}">
                <div class="listing-price">${data.price}</div>
                <div class="listing-badge">
                    <i class="far fa-heart"></i>
                </div>
            </div>
            <div class="p-3">
                <h6 class="fw-bold text-dark mb-2">${data.title}</h6>
                <p class="text-secondary small mb-2">
                    <i class="fas fa-map-marker-alt me-2"></i>${data.location}
                </p>
                <div class="d-flex justify-content-between text-secondary small">
                    <span><i class="fas fa-clock me-1"></i>${data.time}</span>
                    <span class="text-success fw-bold">Активна</span>
                </div>
            </div>
        </a>
    `;
    
    // Re-initialize likes for new element
    setTimeout(() => initializeLikes(), 100);
    
    return col;
}

// ========== SEARCH FILTER ==========
function initializeSearchFilter() {
    const searchInput = document.querySelector('input[name="search"]');
    const locationInput = document.querySelector('input[name="location"]');
    const categorySelect = document.querySelector('select');
    
    if (!searchInput || !locationInput || !categorySelect) return;
    
    // Filter as you type
    [searchInput, locationInput].forEach(input => {
        input.addEventListener('input', filterListings);
    });
    
    categorySelect.addEventListener('change', filterListings);
}

function filterListings() {
    const searchValue = document.querySelector('input[name="search"]')?.value.toLowerCase() || '';
    const locationValue = document.querySelector('input[name="location"]')?.value.toLowerCase() || '';
    const categoryValue = document.querySelector('select')?.value || '';
    
    const listings = document.querySelectorAll('.listing-card');
    let visibleCount = 0;
    
    listings.forEach(listing => {
        const title = listing.querySelector('h6')?.textContent.toLowerCase() || '';
        const location = listing.querySelector('.text-secondary')?.textContent.toLowerCase() || '';
        
        const matchesSearch = searchValue === '' || title.includes(searchValue);
        const matchesLocation = locationValue === '' || location.includes(locationValue);
        const matchesCategory = categoryValue === 'Усі категорії' || categoryValue === '';
        
        if (matchesSearch && matchesLocation && matchesCategory) {
            listing.closest('.col-md-6').style.display = 'block';
            listing.closest('.col-md-6').style.animation = 'fadeInUp 0.3s ease';
            visibleCount++;
        } else {
            listing.closest('.col-md-6').style.display = 'none';
        }
    });
    
    // Show message if no results
    if (visibleCount === 0) {
        showToast('⚠️ За вашим фільтрам нічого не знайдено');
    }
}

// ========== CONTACT MODAL ==========
function initializeContactModal() {
    const contactBtns = document.querySelectorAll('.btn-primary:has(.fa-comment)');
    
    contactBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            openContactModal();
        });
    });
}

function openContactModal() {
    // Check if modal already exists
    let modal = document.getElementById('contactModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'contactModal';
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-3">
                    <div class="modal-header border-0">
                        <h5 class="modal-title fw-bold">Написати повідомлення</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="messageForm">
                            <div class="mb-3">
                                <label for="senderName" class="form-label fw-bold">Ваше ім'я</label>
                                <input type="text" class="form-control" id="senderName" required>
                            </div>
                            <div class="mb-3">
                                <label for="senderEmail" class="form-label fw-bold">Ваш email</label>
                                <input type="email" class="form-control" id="senderEmail" required>
                            </div>
                            <div class="mb-3">
                                <label for="messageText" class="form-label fw-bold">Повідомлення</label>
                                <textarea class="form-control" id="messageText" rows="4" placeholder="Введіть повідомлення..." required></textarea>
                            </div>
                            <button type="submit" class="btn btn-danger w-100">
                                <i class="fas fa-paper-plane me-2"></i>Відправити
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
    
    // Handle form submission
    const form = modal.querySelector('#messageForm');
    form.onsubmit = function(e) {
        e.preventDefault();
        const name = document.getElementById('senderName').value;
        showToast(`✅ Повідомлення від ${name} відправлено!`);
        bsModal.hide();
        form.reset();
    };
}

// ========== PHONE TOGGLE ==========
function initializePhoneToggle() {
    const phoneBtns = document.querySelectorAll('.btn-outline-primary:has(.fa-phone)');
    
    phoneBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (this.textContent.includes('+38')) {
                // Phone is visible, hide it
                this.innerHTML = '<i class="fas fa-phone me-2"></i>Показати номер';
                showToast('Номер телефону приховано');
            } else {
                // Show phone
                this.innerHTML = '<i class="fas fa-phone me-2"></i>+38 (067) 123-45-67';
                showToast('Номер телефону показано ✅');
            }
        });
    });
}

// ========== SCROLL ANIMATIONS ==========
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.5s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all cards
    document.querySelectorAll('.listing-card, .category-card, .category-grid-item').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// ========== FILTER BUTTONS (Category Grid) ==========
function initializeFilterButtons() {
    const categoryLinks = document.querySelectorAll('.category-card');
    
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const category = this.querySelector('h5').textContent;
            
            // Add animation to show loading
            document.body.style.cursor = 'wait';
            
            setTimeout(() => {
                document.body.style.cursor = 'default';
                showToast(`🔍 Поиск в категории: ${category}`);
                // In real app, this would navigate to search-results.html with filter
            }, 300);
        });
    });
}

// ========== TOAST NOTIFICATION ==========
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #2C3E50;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
        max-width: 300px;
    `;
    
    document.body.appendChild(toast);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ========== ADD ANIMATION KEYFRAMES ==========
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .liked {
        animation: pulse 0.5s ease !important;
    }
    
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
    
    .toast-notification {
        border-left: 4px solid #667eea;
    }
`;
document.head.appendChild(style);

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

console.log('✨ ClassiAD Interactive Features Loaded!');
