/* ========================================
   T11 TRUTH - Premium F1 Fan Base
   Application Logic
   ======================================== */

// ========================================
// Configuration
// ========================================
const CONFIG = {
    YOUTUBE_API_KEY: localStorage.getItem('t11_youtube_api_key') || '',
    F1_CHANNEL_ID: 'UCB_qr75-ydFVKSF9Dmo6izg',
    F1_WEBSITE_URL: 'https://www.formula1.com/',
    DEMO_VIDEOS: [
        {
            id: 'demo_1',
            title: 'Miami Grand Prix 2026 Highlights',
            videoId: null,
            thumbnail: 'assets/images/Logo.png',
            channelTitle: 'FORMULA 1',
            publishedAt: '2026-05-01',
            source: 'f1_website',
            searchUrl: 'https://www.formula1.com/en/latest/article/still-not-where-i-want-it-to-be-verstappen-pushing-for-more-red-bull-performance-despite-p5-in-miami-sprint-qualifying.2Rt30waIPcpFOAxU4x7sHd',
            isDemo: true
        },
        {
            id: 'demo_2',
            title: 'Verstappen Threatens to Quit Over 2026 Regulations',
            videoId: null,
            thumbnail: 'assets/images/Logo.png',
            channelTitle: 'Formula 1 News',
            publishedAt: '2026-05-01',
            source: 'f1_website',
            searchUrl: 'https://www.formula1.com/en/latest/article/still-not-where-i-want-it-to-be-verstappen-pushing-for-more-red-bull-performance-despite-p5-in-miami-sprint-qualifying.2Rt30waIPcpFOAxU4x7sHd',
            isDemo: true
        },
        {
            id: 'demo_3',
            title: 'F1 Tech Talk: 2026 Regulation Changes Explained',
            videoId: null,
            thumbnail: 'assets/images/Logo.png',
            channelTitle: 'FORMULA 1',
            publishedAt: '2026-04-28',
            source: 'f1_website',
            searchUrl: 'https://www.formula1.com/en/video',
            isDemo: true
        }
    ]
};

// State
let videos = JSON.parse(localStorage.getItem('t11_videos')) || [];
let apiKey = CONFIG.YOUTUBE_API_KEY;

// ========================================
// Initialization
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initLucideIcons();
    initCanvasAnimation();
    initNavigation();
    initMobileMenu();
    initScrollAnimations();
    initStatsCounter();
    initVideoAggregator();
    initForms();
    initModals();

    // Check if first visit - load demos
    if (videos.length === 0) {
        videos = [...CONFIG.DEMO_VIDEOS];
        saveVideos();
    }
    renderVideos();

    // Load API key into input if exists
    if (apiKey) {
        const apiInput = document.getElementById('apiKeyInput');
        if (apiInput) apiInput.value = apiKey;
        updateApiStatus('API Key loaded from storage', 'success');
    }
});

// ========================================
// Lucide Icons
// ========================================
function initLucideIcons() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// ========================================
// Canvas Hero Animation - F1 Speed Lines
// ========================================
function initCanvasAnimation() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    let lines = [];
    let animationId;
    let mouseX = 0;
    let mouseY = 0;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    // Track mouse for subtle parallax
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / width - 0.5) * 2;
        mouseY = (e.clientY / height - 0.5) * 2;
    });

    class SpeedLine {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.length = Math.random() * 200 + 50;
            this.speed = Math.random() * 15 + 5;
            this.angle = Math.random() * Math.PI * 2;
            this.opacity = Math.random() * 0.3 + 0.1;
            this.width = Math.random() * 2 + 0.5;
            this.color = Math.random() > 0.7 ? '#e10600' : '#ffffff';
        }

        update() {
            this.x += Math.cos(this.angle) * this.speed;
            this.y += Math.sin(this.angle) * this.speed;

            // Wrap around
            if (this.x > width + this.length) this.x = -this.length;
            if (this.x < -this.length) this.x = width + this.length;
            if (this.y > height + this.length) this.y = -this.length;
            if (this.y < -this.length) this.y = height + this.length;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.strokeStyle = this.color;
            ctx.lineWidth = this.width;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(
                this.x - Math.cos(this.angle) * this.length,
                this.y - Math.sin(this.angle) * this.length
            );
            ctx.stroke();
            ctx.restore();
        }
    }

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 2;
            this.speedY = (Math.random() - 0.5) * 2;
            this.opacity = Math.random() * 0.5 + 0.2;
            this.color = Math.random() > 0.6 ? '#e10600' : '#ffffff';
        }

        update() {
            this.x += this.speedX + mouseX * 2;
            this.y += this.speedY + mouseY * 2;

            if (this.x < 0 || this.x > width) this.speedX *= -1;
            if (this.y < 0 || this.y > height) this.speedY *= -1;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    // Initialize
    for (let i = 0; i < 40; i++) {
        lines.push(new SpeedLine());
    }
    for (let i = 0; i < 30; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Draw speed lines
        lines.forEach(line => {
            line.update();
            line.draw();
        });

        // Draw particles
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        // Draw radial gradient overlay for depth
        const gradient = ctx.createRadialGradient(
            width / 2 + mouseX * 30, 
            height / 2 + mouseY * 30, 
            0,
            width / 2, 
            height / 2, 
            width * 0.8
        );
        gradient.addColorStop(0, 'rgba(225, 6, 0, 0.03)');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        animationId = requestAnimationFrame(animate);
    }

    animate();

    // Cleanup on visibility change
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else {
            animate();
        }
    });
}

// ========================================
// Navigation
// ========================================
function initNavigation() {
    const nav = document.getElementById('mainNav');
    if (!nav) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });

                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

// ========================================
// Mobile Menu
// ========================================
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const closeBtn = document.getElementById('closeMobileMenu');
    const menu = document.getElementById('mobileMenu');

    if (menuBtn && menu) {
        menuBtn.addEventListener('click', () => {
            menu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeBtn && menu) {
        closeBtn.addEventListener('click', closeMobileMenu);
    }
}

function closeMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) {
        menu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ========================================
// Scroll Animations (Intersection Observer)
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, delay * 1000);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });
}

// ========================================
// Stats Counter Animation
// ========================================
function initStatsCounter() {
    const counters = document.querySelectorAll('[data-target]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(start + (target - start) * easeOutQuart);

        element.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target.toLocaleString();
        }
    }

    requestAnimationFrame(update);
}

// ========================================
// Video Aggregator
// ========================================
function initVideoAggregator() {
    // Setup is handled in DOMContentLoaded
}

function toggleApiSettings() {
    const settings = document.querySelector('.api-settings');
    settings.classList.toggle('active');
}

function saveApiKey() {
    const input = document.getElementById('apiKeyInput');
    const key = input.value.trim();

    if (!key) {
        updateApiStatus('Please enter a valid API key', 'error');
        return;
    }

    apiKey = key;
    localStorage.setItem('t11_youtube_api_key', key);
    updateApiStatus('API Key saved successfully!', 'success');

    // Test the key
    testApiKey(key);
}

function clearApiKey() {
    apiKey = '';
    localStorage.removeItem('t11_youtube_api_key');
    document.getElementById('apiKeyInput').value = '';
    updateApiStatus('API Key cleared', 'success');
}

function updateApiStatus(message, type) {
    const status = document.getElementById('apiStatus');
    status.textContent = message;
    status.className = 'api-status ' + type;
}

async function testApiKey(key) {
    try {
        const response = await fetch(
            `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${CONFIG.F1_CHANNEL_ID}&maxResults=1&type=video&key=${key}`
        );

        if (response.ok) {
            updateApiStatus('API Key verified and working!', 'success');
        } else {
            const error = await response.json();
            updateApiStatus('API Error: ' + (error.error?.message || 'Invalid key'), 'error');
        }
    } catch (err) {
        updateApiStatus('Network error. Please check your connection.', 'error');
    }
}

async function addVideo() {
    const input = document.getElementById('videoTitleInput');
    const title = input.value.trim();

    if (!title) {
        showToast('Please enter a video title', 'error');
        return;
    }

    // Check if already exists
    if (videos.some(v => v.title.toLowerCase() === title.toLowerCase())) {
        showToast('This video is already in your list', 'error');
        return;
    }

    if (!apiKey) {
        // Add as pending/search on F1 website
        const video = {
            id: 'vid_' + Date.now(),
            title: title,
            videoId: null,
            thumbnail: `https://img.youtube.com/vi/placeholder/maxresdefault.jpg`,
            channelTitle: 'Formula 1',
            publishedAt: new Date().toISOString().split('T')[0],
            source: 'f1_website',
            searchUrl: `https://www.formula1.com/en/search?q=${encodeURIComponent(title)}`
        };
        videos.unshift(video);
        saveVideos();
        renderVideos();
        input.value = '';
        showToast('Video added (API key required for YouTube search)', 'success');
        return;
    }

    // Show loading state
    showToast('Searching official F1 content...', 'success');

    try {
        const result = await searchYouTube(title);

        if (result && result.videoId) {
            const video = {
                id: 'vid_' + Date.now(),
                title: result.title,
                videoId: result.videoId,
                thumbnail: result.thumbnail,
                channelTitle: result.channelTitle,
                publishedAt: new Date().toISOString().split('T')[0],
                source: 'youtube'
            };
            videos.unshift(video);
            showToast('Official F1 video found and added!', 'success');
        } else {
            // Not found on YouTube - link to F1 website
            const video = {
                id: 'vid_' + Date.now(),
                title: title,
                videoId: null,
                thumbnail: `https://img.youtube.com/vi/placeholder/maxresdefault.jpg`,
                channelTitle: 'Formula 1',
                publishedAt: new Date().toISOString().split('T')[0],
                source: 'f1_website',
                searchUrl: `https://www.formula1.com/en/search?q=${encodeURIComponent(title)}`
            };
            videos.unshift(video);
            showToast('Video not found on YouTube. Linked to F1.com instead.', 'error');
        }

        saveVideos();
        renderVideos();
        input.value = '';
    } catch (err) {
        console.error(err);
        showToast('Search failed. Please check your API key.', 'error');
    }
}

function addSuggested(title) {
    document.getElementById('videoTitleInput').value = title;
    addVideo();
}

async function searchYouTube(title) {
    // First try official F1 channel
    let url = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${CONFIG.F1_CHANNEL_ID}&q=${encodeURIComponent(title)}&type=video&maxResults=1&key=${apiKey}`;

    let response = await fetch(url);
    let data = await response.json();

    if (data.items && data.items.length > 0) {
        return {
            videoId: data.items[0].id.videoId,
            title: data.items[0].snippet.title,
            thumbnail: data.items[0].snippet.thumbnails.high?.url || data.items[0].snippet.thumbnails.default?.url,
            channelTitle: data.items[0].snippet.channelTitle
        };
    }

    // If not found in official channel, try general search with F1 prefix
    url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent('Formula 1 ' + title)}&type=video&maxResults=1&key=${apiKey}`;

    response = await fetch(url);
    data = await response.json();

    if (data.items && data.items.length > 0) {
        return {
            videoId: data.items[0].id.videoId,
            title: data.items[0].snippet.title,
            thumbnail: data.items[0].snippet.thumbnails.high?.url || data.items[0].snippet.thumbnails.default?.url,
            channelTitle: data.items[0].snippet.channelTitle
        };
    }

    return null;
}

function removeVideo(id) {
    videos = videos.filter(v => v.id !== id);
    saveVideos();
    renderVideos();
    showToast('Video removed', 'success');
}

function saveVideos() {
    localStorage.setItem('t11_videos', JSON.stringify(videos));
}

function renderVideos() {
    const grid = document.getElementById('videoGrid');
    const empty = document.getElementById('videosEmpty');

    if (!grid) return;

    if (videos.length === 0) {
        grid.innerHTML = '';
        empty.classList.add('active');
        return;
    }

    empty.classList.remove('active');

    grid.innerHTML = videos.map(video => {
        if (video.source === 'youtube' && video.videoId) {
            return `
                <div class="video-card" data-id="${video.id}">
                    <div class="video-embed">
                        <iframe 
                            src="https://www.youtube.com/embed/${video.videoId}?rel=0&modestbranding=1" 
                            title="${escapeHtml(video.title)}"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowfullscreen
                            loading="lazy">
                        </iframe>
                    </div>
                    <div class="video-info">
                        <h4 class="video-title">${escapeHtml(video.title)}</h4>
                        <div class="video-meta">
                            <span><i data-lucide="user" class="icon-sm"></i> ${escapeHtml(video.channelTitle)}</span>
                            <span><i data-lucide="calendar" class="icon-sm"></i> ${video.publishedAt}</span>
                        </div>
                        <button class="video-remove" onclick="removeVideo('${video.id}')">
                            <i data-lucide="trash-2" class="icon-sm"></i> Remove
                        </button>
                    </div>
                </div>
            `;
        } else {
            // F1 Website fallback
            const searchUrl = video.searchUrl || CONFIG.F1_WEBSITE_URL;
            return `
                <div class="video-card" data-id="${video.id}">
                    <div class="video-thumbnail">
                        <img src="${video.thumbnail}" alt="${escapeHtml(video.title)}" 
                             onerror="this.src='assets/images/Logo.png'; this.style.objectFit='contain'; this.style.padding='20px'; this.style.background='#111';" loading="lazy">
                        <div class="video-thumbnail-overlay">
                            <i data-lucide="external-link"></i>
                            <span>View on Formula1.com</span>
                        </div>
                    </div>
                    <div class="video-info">
                        <h4 class="video-title">${escapeHtml(video.title)}</h4>
                        <div class="video-meta">
                            <span><i data-lucide="globe" class="icon-sm"></i> formula1.com</span>
                            <span><i data-lucide="calendar" class="icon-sm"></i> ${video.publishedAt}</span>
                        </div>
                        <a href="${searchUrl}" target="_blank" rel="noopener" class="btn btn-sm btn-outline" style="margin-top: 12px; width: 100%;">
                            <i data-lucide="external-link"></i>
                            Watch on F1.com
                        </a>
                        <button class="video-remove" onclick="removeVideo('${video.id}')">
                            <i data-lucide="trash-2" class="icon-sm"></i> Remove
                        </button>
                    </div>
                </div>
            `;
        }
    }).join('');

    // Re-init icons for new content
    initLucideIcons();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ========================================
// Forms & Lead Capture
// ========================================
function initForms() {
    // Hero lead form
    const heroForm = document.getElementById('heroLeadForm');
    if (heroForm) {
        heroForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('heroEmail').value;
            saveLead(email, 'hero');
            showToast('Welcome to the grid! Check your email for 15% off.', 'success');
            heroForm.reset();
        });
    }

    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('newsletterEmail').value;
            const name = document.getElementById('newsletterName').value;
            const country = document.getElementById('newsletterCountry').value;
            saveLead(email, 'newsletter', { name, country });
            showToast('Subscribed successfully! Welcome to T11 TRUTH.', 'success');
            newsletterForm.reset();
        });
    }

    // Waitlist form
    const waitlistForm = document.getElementById('waitlistForm');
    if (waitlistForm) {
        waitlistForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('waitlistEmail').value;
            const size = document.getElementById('waitlistSize').value;
            const product = document.getElementById('waitlistProduct').value;
            saveLead(email, 'waitlist', { size, product });
            showToast('You\'re on the list! We\'ll notify you when it\'s back.', 'success');
            closeWaitlist();
            waitlistForm.reset();
        });
    }
}

function saveLead(email, source, extra = {}) {
    const leads = JSON.parse(localStorage.getItem('t11_leads') || '[]');
    leads.push({
        email,
        source,
        ...extra,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
    });
    localStorage.setItem('t11_leads', JSON.stringify(leads));

    // Here you would typically send to your backend or email service
    console.log('Lead captured:', { email, source, ...extra });
}

// ========================================
// Modal System
// ========================================
function initModals() {
    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeWaitlist();
        }
    });
}

function openWaitlist(product) {
    const modal = document.getElementById('waitlistModal');
    const productName = document.getElementById('waitlistProductName');
    const productInput = document.getElementById('waitlistProduct');
    const productImg = document.getElementById('waitlistProductImg');

    const products = {
        black: { name: 'The Midnight Race Hoodie - Black', img: 'assets/images/product-black.png' },
        pink: { name: 'The Sprint Hoodie - Dusty Pink', img: 'assets/images/product-pink.png' },
        grey: { name: 'The Engineered Hoodie - Heather Grey', img: 'assets/images/product-grey.png' },
        cream: { name: 'The Paddock Hoodie - Cream Apricot', img: 'assets/images/product-cream.png' },
        offwhite: { name: 'The Pole Position Hoodie - Off-White', img: 'assets/images/product-offwhite.png' }
    };

    const info = products[product] || products.cream;
    productName.textContent = info.name;
    productInput.value = product;
    productImg.src = info.img;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeWaitlist() {
    const modal = document.getElementById('waitlistModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ========================================
// Toast Notifications
// ========================================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;

    // Update icon based on type
    const icon = toast.querySelector('i');
    if (type === 'error') {
        icon.setAttribute('data-lucide', 'alert-circle');
        icon.style.color = '#ef4444';
    } else {
        icon.setAttribute('data-lucide', 'check-circle');
        icon.style.color = '#22c55e';
    }

    lucide.createIcons();
    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 4000);
}

// ========================================
// Cart Functionality (Basic)
// ========================================
let cart = JSON.parse(localStorage.getItem('t11_cart') || '[]');

function updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    if (badge) {
        badge.textContent = cart.length;
    }
}

updateCartBadge();

// Make functions globally accessible
window.toggleApiSettings = toggleApiSettings;
window.saveApiKey = saveApiKey;
window.clearApiKey = clearApiKey;
window.addVideo = addVideo;
window.addSuggested = addSuggested;
window.removeVideo = removeVideo;
window.openWaitlist = openWaitlist;
window.closeWaitlist = closeWaitlist;
window.closeMobileMenu = closeMobileMenu;
