
// Travelwaygo Main JavaScript
// Pure JavaScript - No frameworks required

const config = { 
    flightRedirect: "https://flights.travelwaygo.com", 
    hotelRedirect: "https://hotels.travelwaygo.com",
    formspreeEndpoint: "YOUR_FORMSPREE_ENDPOINT" // Replace with your Formspree endpoint
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    loadSettings();
    initMobileMenu();
    initFooterAccordion();
    initFAQAccordion();
    initContactForm();
    initSearchForms();
    
    // Page-specific initializations
    const path = window.location.pathname;
    if (path.includes('index.html') || path.endsWith('/')) {
        renderFlightDeals();
        initPromoCarousel();
        initTripTypeToggle();
    }
    if (path.includes('hotels.html')) {
        renderHotelDeals();
        initPromoCarousel();
    }
    if (path.includes('deals.html')) {
        renderAllDeals();
    }
    if (path.includes('blog.html')) renderBlogList();
    if (path.includes('blog-post.html')) renderBlogPost();
}

// Mobile Menu
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }
}

// Regional Settings Modal
function toggleRegionModal() { 
    const modal = document.getElementById('regionModal');
    if (modal) modal.classList.toggle('hidden');
    if (!modal.classList.contains('hidden')) populateRegionDropdowns();
}

function populateRegionDropdowns() {
    // Populate currency dropdown
    const currencyList = document.getElementById('currencyList');
    if (currencyList && typeof currencies !== 'undefined') {
        currencyList.innerHTML = currencies.map(c => 
            `<li onclick="selectCurrency('${c.code}', '${c.flag}')" class="p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2">
                <span>${c.flag}</span>
                <span>${c.code} - ${c.name}</span>
            </li>`
        ).join('');
    }
    
    // Populate country dropdown
    const countryList = document.getElementById('countryList');
    if (countryList && typeof countries !== 'undefined') {
        countryList.innerHTML = countries.map(c => 
            `<li onclick="selectCountry('${c.name}', '${c.flag}')" class="p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2">
                <span>${c.flag}</span>
                <span>${c.name}</span>
            </li>`
        ).join('');
    }
}

function filterDropdown(inputId, listId) {
    const filter = document.getElementById(inputId).value.toUpperCase();
    const list = document.getElementById(listId);
    if (list) {
        list.classList.remove('hidden');
        const items = list.getElementsByTagName("li");
        for (let i = 0; i < items.length; i++) {
            items[i].style.display = items[i].innerText.toUpperCase().indexOf(filter) > -1 ? "" : "none";
        }
    }
}

function selectCurrency(code, flag) {
    document.getElementById('currencyInput').value = code;
    document.getElementById('currencyList').classList.add('hidden');
    window.selectedCurrency = { code, flag };
}

function selectCountry(name, flag) {
    document.getElementById('countryInput').value = name;
    document.getElementById('countryList').classList.add('hidden');
    window.selectedCountry = { name, flag };
}

function saveSettings() {
    const currency = window.selectedCurrency || { code: 'PHP', flag: '🇵🇭' };
    const country = window.selectedCountry || { name: 'Philippines', flag: '🇵🇭' };
    
    const settings = { 
        currency: currency.code, 
        currencyFlag: currency.flag,
        country: country.name,
        countryFlag: country.flag
    };
    
    localStorage.setItem('userRegion', JSON.stringify(settings));
    loadSettings();
    toggleRegionModal();
    
    // Refresh deals to show new currency
    renderFlightDeals();
    renderHotelDeals();
}

function loadSettings() {
    const data = JSON.parse(localStorage.getItem('userRegion')) || { 
        currency: 'PHP', 
        currencyFlag: '🇵🇭',
        country: 'Philippines',
        countryFlag: '🇵🇭'
    };
    
    const btn = document.getElementById('regionBtn');
    if (btn) {
        btn.innerHTML = `<span>${data.countryFlag}</span> <span>${data.currency}</span>`;
    }
    
    // Store for global access
    window.userSettings = data;
}

// Trip Type Toggle (One-way / Round-trip)
function initTripTypeToggle() {
    const oneWayBtn = document.getElementById('oneWayBtn');
    const roundTripBtn = document.getElementById('roundTripBtn');
    const returnDate = document.getElementById('returnDate');
    
    if (oneWayBtn && roundTripBtn) {
        oneWayBtn.addEventListener('click', () => {
            oneWayBtn.classList.add('active');
            roundTripBtn.classList.remove('active');
            if (returnDate) {
                returnDate.disabled = true;
                returnDate.value = '';
                returnDate.classList.add('opacity-50');
            }
        });
        
        roundTripBtn.addEventListener('click', () => {
            roundTripBtn.classList.add('active');
            oneWayBtn.classList.remove('active');
            if (returnDate) {
                returnDate.disabled = false;
                returnDate.classList.remove('opacity-50');
            }
        });
    }
}

// Swap From/To fields
function swapLocations() {
    const fromInput = document.getElementById('fromInput');
    const toInput = document.getElementById('toInput');
    if (fromInput && toInput) {
        const temp = fromInput.value;
        fromInput.value = toInput.value;
        toInput.value = temp;
    }
}

// Search Forms
function initSearchForms() {
    const flightSearch = document.getElementById('flightSearchForm');
    const hotelSearch = document.getElementById('hotelSearchForm');
    
    if (flightSearch) {
        flightSearch.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(flightSearch);
            const params = new URLSearchParams(formData);
            
            // Redirect to deals page with search params
            window.location.href = `deals.html?type=flights&${params.toString()}`;
        });
    }
    
    if (hotelSearch) {
        hotelSearch.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(hotelSearch);
            const params = new URLSearchParams(formData);
            window.location.href = `deals.html?type=hotels&${params.toString()}`;
        });
    }
}

// Render Flight Deals
function renderFlightDeals() {
    const container = document.getElementById('flight-deals-container');
    if (!container || typeof flightDeals === 'undefined') return;
    
    const currency = window.userSettings?.currency || 'PHP';
    
    container.innerHTML = flightDeals.map(d => {
        // Convert price to selected currency (simplified)
        const displayPrice = convertPrice(d.price, d.currency, currency);
        
        return `
        <div class="deal-card animate-fade-in">
            <img src="${d.image}" alt="${d.route}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22160%22%3E%3Crect width=%22400%22 height=%22160%22 fill=%22%23e5e7eb%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 fill=%22%239ca3af%22 font-size=%2218%22%3E${d.to}%3C/text%3E%3C/svg%3E'">
            <div class="p-4">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-bold text-gray-900 text-lg">${d.route}</h3>
                    <span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">${d.airline}</span>
                </div>
                <p class="text-sm text-gray-500 mb-3">${d.dates}</p>
                <div class="flex justify-between items-center">
                    <div>
                        <span class="text-xs text-gray-400">Starting from</span>
                        <div class="font-bold text-brand-700 text-xl">${currency} ${displayPrice}</div>
                    </div>
                    <a href="${config.flightRedirect}" class="bg-brand-900 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-medium transition">View deal</a>
                </div>
            </div>
        </div>`;
    }).join('');
}

// Render Hotel Deals
function renderHotelDeals() {
    const container = document.getElementById('hotel-deals-container');
    if (!container || typeof hotelDeals === 'undefined') return;
    
    const currency = window.userSettings?.currency || 'PHP';
    
    container.innerHTML = hotelDeals.map(d => {
        const displayPrice = convertPrice(d.price, d.currency, currency);
        
        return `
        <div class="deal-card animate-fade-in">
            <img src="${d.image}" alt="${d.name}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22160%22%3E%3Crect width=%22400%22 height=%22160%22 fill=%22%23e5e7eb%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 fill=%22%239ca3af%22 font-size=%2218%22%3E${d.name}%3C/text%3E%3C/svg%3E'">
            <div class="p-4">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-bold text-gray-900 text-lg">${d.name}</h3>
                    <div class="flex items-center gap-1 text-sm text-yellow-500">
                        <span>★</span>
                        <span class="text-gray-600">${d.rating}</span>
                    </div>
                </div>
                <p class="text-sm text-gray-500 mb-1">${d.location}</p>
                <p class="text-xs text-gray-400 mb-3">${d.nights} nights</p>
                <div class="flex justify-between items-center">
                    <div>
                        <span class="text-xs text-gray-400">Starting from</span>
                        <div class="font-bold text-brand-700 text-xl">${currency} ${displayPrice}</div>
                    </div>
                    <a href="${config.hotelRedirect}" class="bg-brand-900 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-medium transition">View deal</a>
                </div>
            </div>
        </div>`;
    }).join('');
}

// Render All Deals (for deals.html)
function renderAllDeals() {
    const params = new URLSearchParams(window.location.search);
    const type = params.get('type') || 'flights';
    
    const container = document.getElementById('deals-results');
    if (!container) return;
    
    // Update page title
    const title = document.getElementById('deals-title');
    if (title) {
        title.textContent = type === 'hotels' ? 'Hotel Deals' : 'Flight Deals';
    }
    
    if (type === 'hotels') {
        renderHotelDeals();
    } else {
        renderFlightDeals();
    }
}

// Simple price conversion (placeholder logic)
function convertPrice(price, fromCurrency, toCurrency) {
    // In a real app, you'd use actual exchange rates
    // This is simplified for demonstration
    const rates = {
        'SAR': { 'PHP': 15.2, 'AED': 0.98, 'KWD': 0.082, 'QAR': 0.97, 'BHD': 0.10, 'OMR': 0.10, 'USD': 0.27 },
        'AED': { 'PHP': 15.5, 'SAR': 1.02, 'KWD': 0.084, 'QAR': 0.99, 'BHD': 0.10, 'OMR': 0.10, 'USD': 0.27 },
        'KWD': { 'PHP': 185, 'SAR': 12.2, 'AED': 11.9, 'QAR': 11.8, 'BHD': 1.22, 'OMR': 1.25, 'USD': 3.25 },
        'QAR': { 'PHP': 15.6, 'SAR': 1.03, 'AED': 1.01, 'KWD': 0.085, 'BHD': 0.10, 'OMR': 0.11, 'USD': 0.27 },
        'BHD': { 'PHP': 148, 'SAR': 9.9, 'AED': 9.7, 'KWD': 0.82, 'QAR': 9.7, 'OMR': 1.02, 'USD': 2.65 },
        'OMR': { 'PHP': 145, 'SAR': 9.7, 'AED': 9.5, 'KWD': 0.80, 'QAR': 9.5, 'BHD': 0.98, 'USD': 2.60 },
        'PHP': { 'SAR': 0.066, 'AED': 0.065, 'KWD': 0.0054, 'QAR': 0.064, 'BHD': 0.0068, 'OMR': 0.0069, 'USD': 0.018 }
    };
    
    if (fromCurrency === toCurrency) return price;
    
    const rate = rates[fromCurrency]?.[toCurrency] || 1;
    return Math.round(parseFloat(price) * rate).toLocaleString();
}

// Promotions Carousel
function initPromoCarousel() {
    const carousel = document.getElementById('promoCarousel');
    if (!carousel) return;
    
    // Auto-scroll for mobile
    let scrollInterval;
    const startAutoScroll = () => {
        scrollInterval = setInterval(() => {
            if (carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth) {
                carousel.scrollLeft = 0;
            } else {
                carousel.scrollLeft += 300;
            }
        }, 5000);
    };
    
    if (window.innerWidth < 768) {
        startAutoScroll();
    }
    
    // Pause on hover
    carousel.addEventListener('mouseenter', () => clearInterval(scrollInterval));
    carousel.addEventListener('mouseleave', () => {
        if (window.innerWidth < 768) startAutoScroll();
    });
}

// FAQ Accordion
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');
        
        if (question) {
            question.addEventListener('click', () => {
                const isActive = answer.classList.contains('active');
                
                // Close all others
                faqItems.forEach(otherItem => {
                    otherItem.querySelector('.faq-answer')?.classList.remove('active');
                    otherItem.querySelector('.faq-icon')?.classList.remove('active');
                });
                
                // Toggle current
                if (!isActive) {
                    answer.classList.add('active');
                    icon?.classList.add('active');
                }
            });
        }
    });
}

// Footer Accordion (Mobile)
function initFooterAccordion() {
    const footerHeaders = document.querySelectorAll('.footer-header');
    
    footerHeaders.forEach(header => {
        header.addEventListener('click', () => {
            if (window.innerWidth < 768) {
                const ul = header.nextElementSibling;
                const icon = header.querySelector('.footer-icon');
                
                if (ul && ul.tagName === 'UL') {
                    ul.classList.toggle('active');
                    icon?.classList.toggle('active');
                }
            }
        });
    });
}

// Blog Functions
function renderBlogList() {
    const container = document.getElementById('blog-grid');
    if (!container || typeof blogPosts === 'undefined') return;
    
    container.innerHTML = blogPosts.map(p => `
        <article class="blog-card">
            <img src="${p.image}" alt="${p.title}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22200%22%3E%3Crect width=%22400%22 height=%22200%22 fill=%22%23e5e7eb%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 fill=%22%239ca3af%22 font-size=%2216%22%3EBlog Image%3C/text%3E%3C/svg%3E'">
            <div class="p-4">
                <div class="flex items-center gap-2 mb-2">
                    <span class="text-xs font-medium text-brand-700 bg-brand-100 px-2 py-1 rounded">${p.category}</span>
                    <span class="text-xs text-gray-400">${p.date}</span>
                </div>
                <h2 class="font-bold text-xl mb-2 hover:text-brand-700 transition">
                    <a href="blog-post.html?slug=${p.slug}">${p.title}</a>
                </h2>
                <p class="text-gray-600 text-sm mb-3 line-clamp-2">${p.excerpt}</p>
                <div class="reading-time">
                    <span>⏱</span>
                    <span>${p.readingTime} read</span>
                </div>
            </div>
        </article>
    `).join('');
}

function renderBlogPost() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const post = blogPosts?.find(p => p.slug === slug) || blogPosts[0];
    
    if (post) {
        const titleEl = document.getElementById('post-title');
        const contentEl = document.getElementById('post-content');
        const imageEl = document.getElementById('post-image');
        const metaEl = document.getElementById('post-meta');
        
        if (titleEl) titleEl.textContent = post.title;
        if (contentEl) contentEl.innerHTML = post.content;
        if (imageEl) imageEl.src = post.image;
        if (metaEl) metaEl.innerHTML = `
            <span class="text-brand-700 font-medium">${post.category}</span>
            <span class="text-gray-400">•</span>
            <span class="text-gray-500">${post.date}</span>
            <span class="text-gray-400">•</span>
            <span class="text-gray-500">${post.readingTime} read</span>
        `;
        
        // Update page title
        document.title = `${post.title} | Travelwaygo Blog`;
    }
}

// Contact Form
function initContactForm() {
    const form = document.getElementById('contactForm');
    const reasonSelect = document.getElementById('reasonSelect');
    const messageArea = document.getElementById('messageArea');
    
    // Message templates based on reason
    const templates = {
        'booking': `Hello Travelwaygo Team,

I'm interested in booking assistance for:
- Route: [Please specify your travel route]
- Dates: [Your preferred travel dates]
- Passengers: [Number of passengers]

Could you please help me find the best options?

Thank you!`,
        'price': `Hello Travelwaygo Team,

I noticed a price for [route] at [price] and would like to know:
- Is this price still available?
- Are there any additional fees?
- What are the baggage allowances?

Looking forward to your response.`,
        'partnership': `Hello Travelwaygo Team,

I'm reaching out regarding a potential partnership opportunity.

Company/Organization: [Your company name]
Type of partnership: [Please describe]
Contact email: [Your email]
Phone: [Your phone number]

I'd love to discuss how we can work together.

Best regards,`,
        'technical': `Hello Travelwaygo Support,

I'm experiencing a technical issue with the website.

Issue description: [Please describe what happened]
Browser: [e.g., Chrome, Safari]
Device: [e.g., iPhone, Desktop]
Steps to reproduce: [What were you doing when the issue occurred?]

Please let me know if you need any additional information.

Thank you,`,
        'other': `Hello Travelwaygo Team,

[Your message here]

Thank you for your assistance.`
    };
    
    if (reasonSelect && messageArea) {
        reasonSelect.addEventListener('change', (e) => {
            const template = templates[e.target.value] || templates['other'];
            messageArea.value = template;
        });
    }
    
    if (form) {
        form.addEventListener('submit', handleContactSubmit);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Submit to Formspree
    fetch(config.formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            showSuccessPopup();
            form.reset();
        } else {
            alert('There was an error sending your message. Please try again.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('There was an error sending your message. Please try again.');
    })
    .finally(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
}

function showSuccessPopup() {
    const popup = document.getElementById('successPopup');
    if (popup) {
        popup.classList.remove('hidden');
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            popup.classList.add('hidden');
        }, 5000);
    }
}

function closeSuccessPopup() {
    const popup = document.getElementById('successPopup');
    if (popup) popup.classList.add('hidden');
}

// Close modals on outside click
document.addEventListener('click', (e) => {
    const regionModal = document.getElementById('regionModal');
    if (regionModal && !regionModal.classList.contains('hidden')) {
        if (e.target === regionModal) {
            toggleRegionModal();
        }
    }
});
