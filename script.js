// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Fleet Gallery - Load Images Dynamically
function loadFleetGallery() {
    const fleetGallery = document.getElementById('fleet-gallery');
    const imageCount = 18; // Based on the images 1-18 in the directory
    
    for (let i = 1; i <= imageCount; i++) {
        const fleetItem = document.createElement('div');
        fleetItem.className = 'fleet-item';
        
        const img = document.createElement('img');
        img.src = `img/${i}.jpeg`;
        img.alt = `Auto Socorro Bolinha - Veículo ${i}`;
        img.onerror = function() {
            // Hide the container if image fails to load
            this.parentElement.style.display = 'none';
        };
        
        fleetItem.appendChild(img);
        fleetGallery.appendChild(fleetItem);
        
        // Add click event for image modal (optional enhancement)
        fleetItem.addEventListener('click', () => {
            openImageModal(img.src, img.alt);
        });
    }
}

// Image Modal Function
function openImageModal(src, alt) {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="modal-backdrop">
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <img src="${src}" alt="${alt}">
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles if not already present
    if (!document.querySelector('#modal-styles')) {
        const modalStyles = document.createElement('style');
        modalStyles.id = 'modal-styles';
        modalStyles.textContent = `
            .image-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                opacity: 0;
                animation: fadeIn 0.3s ease forwards;
            }
            
            @keyframes fadeIn {
                to { opacity: 1; }
            }
            
            .modal-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
            }
            
            .modal-content img {
                max-width: 100%;
                max-height: 100%;
                border-radius: 10px;
            }
            
            .modal-close {
                position: absolute;
                top: -40px;
                right: 0;
                color: white;
                font-size: 2rem;
                cursor: pointer;
                font-weight: bold;
                z-index: 2001;
            }
            
            .modal-close:hover {
                color: #f39c12;
            }
        `;
        document.head.appendChild(modalStyles);
    }
    
    // Close modal events
    const closeBtn = modal.querySelector('.modal-close');
    const backdrop = modal.querySelector('.modal-backdrop');
    
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
            document.body.removeChild(modal);
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
            }
            document.removeEventListener('keydown', escapeHandler);
        }
    });
}

// Header Background Change on Scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(44, 62, 80, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)';
        header.style.backdropFilter = 'none';
    }
});

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .feature, .stat');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize animations
document.addEventListener('DOMContentLoaded', () => {
    // Set initial state for animated elements
    const elements = document.querySelectorAll('.service-card, .feature, .stat');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });
});

window.addEventListener('scroll', animateOnScroll);

// Phone number formatting for Brazil
function formatPhoneNumber(phone) {
    // Remove all non-digits
    const cleaned = phone.replace(/\D/g, '');
    
    // Format as (XX) XXXXX-XXXX
    if (cleaned.length === 11) {
        return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
    }
    return phone;
}

// Add click tracking for analytics (if needed)
function trackClick(element, action) {
    // This function can be extended to integrate with analytics platforms
    console.log(`Clicked: ${element} - ${action}`);
}

// Add event listeners for tracking important clicks
document.addEventListener('DOMContentLoaded', () => {
    // Track emergency button clicks
    document.querySelectorAll('.btn-emergency, .btn-emergency-large').forEach(btn => {
        btn.addEventListener('click', () => {
            trackClick('Emergency Button', 'Phone Call');
        });
    });
    
    // Track WhatsApp button clicks
    document.querySelectorAll('.whatsapp-float').forEach(btn => {
        btn.addEventListener('click', () => {
            trackClick('WhatsApp Button', 'WhatsApp Message');
        });
    });
    
    // Load fleet gallery
    loadFleetGallery();
    
    // Initialize scroll animations
    animateOnScroll();
});

// Add service worker for better performance (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(() => console.log('Service Worker registered'))
            .catch(() => console.log('Service Worker registration failed'));
    });
}

// Auto-refresh page if offline and comes back online
window.addEventListener('online', () => {
    if (document.visibilityState === 'visible') {
        window.location.reload();
    }
});

// Add loading state for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        if (!img.complete) {
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s ease';
            
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
            
            img.addEventListener('error', () => {
                img.style.display = 'none';
            });
        }
    });
});
