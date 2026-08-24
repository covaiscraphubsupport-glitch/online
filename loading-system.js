/* =====================================================
   COVAI SCRAP HUB - LOADING ANIMATION SYSTEM
===================================================== */

// Loading messages for different routes
const loadingMessages = {
    'index-customer': [
        '📊 Fetching today\'s rates...',
        '🔄 Loading materials...',
        '✨ Preparing your experience...'
    ],
    'customer-cart': [
        '🛒 Loading your cart...',
        '💰 Calculating totals...',
        '📦 Preparing items...'
    ],
    'cart-details': [
        '📝 Loading form...',
        '🎯 Almost ready...',
        '✅ Final step...'
    ],
    'default': [
        '⏳ Loading...',
        '🔄 Please wait...',
        '✨ Getting ready...'
    ]
};

// Create loading overlay HTML
function createLoadingOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'loadingOverlay';
    overlay.className = 'loading-overlay';
    overlay.innerHTML = `
        <div class="loading-content">
            <div class="loading-spinner">
                <div class="spinner-ring"></div>
                <div class="spinner-ring"></div>
                <div class="spinner-ring"></div>
                <div class="spinner-logo">♻</div>
            </div>
            <div class="loading-text" id="loadingText">Loading...</div>
            <div class="loading-progress">
                <div class="progress-bar" id="progressBar"></div>
            </div>
        </div>
    `;
    return overlay;
}

// Show loading screen
function showLoading(route = 'default') {
    // Remove existing overlay if any
    const existing = document.getElementById('loadingOverlay');
    if (existing) existing.remove();

    // Create and add overlay
    const overlay = createLoadingOverlay();
    document.body.appendChild(overlay);

    // Force reflow
    overlay.offsetHeight;

    // Show overlay
    overlay.classList.add('show');

    // Get messages for this route
    const messages = loadingMessages[route] || loadingMessages['default'];
    let messageIndex = 0;
    const textElement = document.getElementById('loadingText');
    const progressBar = document.getElementById('progressBar');

    // Animate progress bar
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 90) progress = 90;
        progressBar.style.width = progress + '%';
    }, 200);

    // Rotate messages
    const messageInterval = setInterval(() => {
        messageIndex = (messageIndex + 1) % messages.length;
        textElement.style.opacity = '0';
        setTimeout(() => {
            textElement.textContent = messages[messageIndex];
            textElement.style.opacity = '1';
        }, 200);
    }, 1500);

    // Store intervals for cleanup
    window._loadingIntervals = { progressInterval, messageInterval };
}

// Hide loading screen
function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (!overlay) return;

    // Clear intervals
    if (window._loadingIntervals) {
        clearInterval(window._loadingIntervals.progressInterval);
        clearInterval(window._loadingIntervals.messageInterval);
    }

    // Complete progress bar
    const progressBar = document.getElementById('progressBar');
    if (progressBar) progressBar.style.width = '100%';

    // Hide overlay
    setTimeout(() => {
        overlay.classList.add('hide');
        setTimeout(() => {
            overlay.remove();
        }, 500);
    }, 300);
}

// Navigate with loading animation
function navigateWithLoading(url, route = 'default') {
    showLoading(route);

    // Simulate minimum loading time for smooth animation
    setTimeout(() => {
        window.location.href = url;
    }, 1000);
}

// Auto-hide loading on page load
window.addEventListener('load', () => {
    setTimeout(hideLoading, 800);
});

// Expose globally
window.showLoading = showLoading;
window.hideLoading = hideLoading;
window.navigateWithLoading = navigateWithLoading;

console.log('✓ Loading animation system initialized');
