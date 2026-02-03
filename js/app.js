/**
 * RoastMyFace - AI Photo Roast Generator
 * Premium JavaScript Application
 */

// ============================================
// Savage Roasts Database
// ============================================
const ROASTS = [
    // Face roasts
    "Your face is the reason God created the back of the head.",
    "You look like the 'before' picture in a life-changing makeover show that never happened.",
    "I've seen better looking faces on a WANTED poster.",
    "Your face looks like it was designed by a committee who all hated each other.",
    "You look like you were drawn from memory by someone who met you once at a party.",
    "That face could make an onion cry.",
    "If 'meh' was a person, it would look at you and feel better about itself.",
    "Your face is proof that evolution can go in reverse.",
    "You look like God ran out of budget when he got to you.",
    "I've seen more life in a DMV photo.",
    
    // Appearance roasts
    "You look like you peak in the comments section of local news articles.",
    "Your style screams 'I've given up, but quietly.'",
    "You look like someone who still uses Internet Explorer... by choice.",
    "That look says 'I peaked in middle school and it's been downhill ever since.'",
    "You look like every background character in every movie ever.",
    "Your aesthetic is 'clearance rack at Ross.'",
    "You look like you alphabetize your spices but still eat cereal for dinner.",
    "That face has 'participates in the office birthday fund' written all over it.",
    "You give off strong 'I'd like to speak to the manager' energy.",
    "You look like a 3/10 on your best day. Today is not your best day.",
    
    // Personality assumptions
    "You look like your personality is 'I watch The Office' and nothing else.",
    "Something tells me your most interesting fact is that you have a pet.",
    "You look like you describe yourself as 'fluent in sarcasm' in your dating bio.",
    "I bet you unironically say 'adulting is hard.'",
    "You look like you peaked when you got 50 likes on a Facebook post in 2014.",
    "You have the energy of someone who shows up 10 minutes early to everything but still brings nothing to the table.",
    "You look like your idea of adventure is trying a new frozen pizza brand.",
    "I bet your search history is just recipes you'll never make.",
    "You look like you call yourself an 'old soul' but really you're just boring.",
    "Your face says 'I cry during commercials.'",
    
    // Savage burns
    "You're not ugly, you're just really, really unfortunate looking.",
    "If disappointment had a face, it would apologize to yours.",
    "You look like your parents are still trying to figure out where they went wrong.",
    "That's the kind of face that makes other people feel better about themselves.",
    "Your mirror deserves a raise for dealing with you every day.",
    "You look like the reason someone became a morning person—to avoid seeing you.",
    "Even your reflection sighs when it sees you.",
    "You're the human equivalent of a participation trophy.",
    "You look like autocorrect—everyone tolerates you but nobody actually wants you.",
    "If 'I settled' was a person, you'd be their Facebook profile picture.",
    
    // Tech-themed roasts
    "Your face has the resolution of a 2006 webcam.",
    "You look like a CAPTCHA test that nobody wants to solve.",
    "Your aesthetic is 'Windows Vista loading screen.'",
    "You have the appeal of a pop-up ad.",
    "You look like an unsubscribe button that doesn't work.",
    "Your face is buffering.",
    "You look like the human version of 'read receipts on but no reply.'",
    "That's the face of someone who still has Yahoo as their homepage.",
    "You look like a 404 error came to life.",
    "Your vibe is 'please drink a verification can to proceed.'",
];

const LOADING_MESSAGES = [
    "Analyzing your face...",
    "Calculating disappointment levels...",
    "Consulting the roast gods...",
    "Finding your deepest insecurities...",
    "Sharpening the insults...",
    "Loading maximum savagery...",
    "Your ego is about to get wrecked...",
    "Preparing emotional damage...",
    "Scanning for things to roast (found many)...",
    "AI is laughing already...",
];

// ============================================
// DOM Elements
// ============================================
const elements = {
    // Navigation
    roastCounter: document.getElementById('roast-counter'),
    
    // Hero
    startRoastBtn: document.getElementById('start-roast-btn'),
    howItWorksBtn: document.getElementById('how-it-works-btn'),
    
    // Upload
    uploadZone: document.getElementById('upload-zone'),
    fileInput: document.getElementById('file-input'),
    previewState: document.getElementById('preview-state'),
    previewImage: document.getElementById('preview-image'),
    removeImage: document.getElementById('remove-image'),
    generateRoastBtn: document.getElementById('generate-roast-btn'),
    loadingState: document.getElementById('loading-state'),
    loaderText: document.getElementById('loader-text'),
    
    // Result
    resultSection: document.getElementById('result-section'),
    resultCard: document.getElementById('result-card'),
    resultImage: document.getElementById('result-image'),
    roastText: document.getElementById('roast-text'),
    ratingFlames: document.getElementById('rating-flames'),
    confettiContainer: document.getElementById('confetti-container'),
    
    // Share buttons
    shareTwitter: document.getElementById('share-twitter'),
    copyLink: document.getElementById('copy-link'),
    downloadImage: document.getElementById('download-image'),
    roastAgainBtn: document.getElementById('roast-again-btn'),
    roastFriendBtn: document.getElementById('roast-friend-btn'),
    
    // Referral
    referralLink: document.getElementById('referral-link'),
    copyReferral: document.getElementById('copy-referral'),
    referralCount: document.getElementById('referral-count'),
    referralClicks: document.getElementById('referral-clicks'),
    
    // Waitlist
    waitlistForm: document.getElementById('waitlist-form'),
    waitlistEmail: document.getElementById('waitlist-email'),
    waitlistSuccess: document.getElementById('waitlist-success'),
    
    // Toast
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message'),
};

// ============================================
// State
// ============================================
let state = {
    uploadedImage: null,
    currentRoast: null,
    totalRoasts: 1247893,
    referralCode: null,
};

// ============================================
// Utility Functions
// ============================================
function getRandomRoast() {
    return ROASTS[Math.floor(Math.random() * ROASTS.length)];
}

function getRandomLoadingMessage() {
    return LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)];
}

function generateReferralCode() {
    return 'ref_' + Math.random().toString(36).substring(2, 10);
}

function formatNumber(num) {
    return num.toLocaleString('en-US');
}

function showToast(message) {
    elements.toastMessage.textContent = message;
    elements.toast.classList.add('show');
    elements.toast.classList.remove('hidden');
    
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, 3000);
}

function scrollToElement(element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ============================================
// Counter Animation
// ============================================
function animateCounter() {
    let count = state.totalRoasts;
    
    setInterval(() => {
        // Random increment between 1-5
        count += Math.floor(Math.random() * 5) + 1;
        elements.roastCounter.textContent = formatNumber(count);
        state.totalRoasts = count;
    }, 3000);
}

// ============================================
// Upload Handling
// ============================================
function initUpload() {
    // Click to upload
    elements.uploadZone.addEventListener('click', () => {
        elements.fileInput.click();
    });
    
    // File input change
    elements.fileInput.addEventListener('change', handleFileSelect);
    
    // Drag and drop
    elements.uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        elements.uploadZone.classList.add('dragover');
    });
    
    elements.uploadZone.addEventListener('dragleave', () => {
        elements.uploadZone.classList.remove('dragover');
    });
    
    elements.uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        elements.uploadZone.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });
    
    // Remove image
    elements.removeImage.addEventListener('click', resetUpload);
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
}

function handleFile(file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
        showToast('Please upload an image file');
        return;
    }
    
    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
        showToast('File too large. Max 10MB.');
        return;
    }
    
    // Read and display preview
    const reader = new FileReader();
    reader.onload = (e) => {
        state.uploadedImage = e.target.result;
        elements.previewImage.src = e.target.result;
        
        // Show preview state
        elements.uploadZone.classList.add('hidden');
        elements.previewState.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
}

function resetUpload() {
    state.uploadedImage = null;
    elements.fileInput.value = '';
    elements.previewImage.src = '';
    
    elements.previewState.classList.add('hidden');
    elements.loadingState.classList.add('hidden');
    elements.uploadZone.classList.remove('hidden');
    elements.resultSection.classList.add('hidden');
}

// ============================================
// Roast Generation
// ============================================
function generateRoast() {
    // Hide preview, show loading
    elements.previewState.classList.add('hidden');
    elements.loadingState.classList.remove('hidden');
    
    // Cycle through loading messages
    let messageIndex = 0;
    const messageInterval = setInterval(() => {
        elements.loaderText.textContent = getRandomLoadingMessage();
        messageIndex++;
    }, 800);
    
    // Simulate API call (2-4 seconds)
    const delay = 2000 + Math.random() * 2000;
    
    setTimeout(() => {
        clearInterval(messageInterval);
        showResult();
    }, delay);
}

function showResult() {
    // Get random roast
    state.currentRoast = getRandomRoast();
    
    // Update result section
    elements.resultImage.src = state.uploadedImage;
    elements.roastText.textContent = `"${state.currentRoast}"`;
    
    // Random savagery rating (3-5 flames)
    const rating = 3 + Math.floor(Math.random() * 3);
    elements.ratingFlames.innerHTML = '🔥'.repeat(rating) + 
        '<span style="opacity: 0.2">' + '🔥'.repeat(5 - rating) + '</span>';
    
    // Hide loading, show result
    elements.loadingState.classList.add('hidden');
    elements.resultSection.classList.remove('hidden');
    
    // Scroll to result
    scrollToElement(elements.resultCard);
    
    // Trigger confetti
    createConfetti();
    
    // Increment counter
    state.totalRoasts++;
    elements.roastCounter.textContent = formatNumber(state.totalRoasts);
}

// ============================================
// Confetti Effect
// ============================================
function createConfetti() {
    const colors = ['#ff2d6d', '#ff6b35', '#a855f7', '#fbbf24', '#22c55e'];
    const container = elements.confettiContainer;
    
    // Clear existing confetti
    container.innerHTML = '';
    
    // Create confetti pieces
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.cssText = `
            left: ${Math.random() * 100}%;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            animation-delay: ${Math.random() * 0.5}s;
            transform: rotate(${Math.random() * 360}deg);
        `;
        container.appendChild(confetti);
    }
    
    // Clean up after animation
    setTimeout(() => {
        container.innerHTML = '';
    }, 4000);
}

// ============================================
// Sharing
// ============================================
function shareOnTwitter() {
    const text = `I just got roasted by AI 🔥\n\n"${state.currentRoast}"\n\nGet roasted: `;
    const url = window.location.href;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(twitterUrl, '_blank');
}

function copyLinkToClipboard() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        showToast('Link copied to clipboard!');
    });
}

function downloadRoastImage() {
    // Create a canvas to combine image and text
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = 600;
    canvas.height = 400;
    
    // Background
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Gradient header
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, '#ff2d6d');
    gradient.addColorStop(1, '#ff6b35');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, 60);
    
    // Header text
    ctx.fillStyle = 'white';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🔥 ROASTED', canvas.width / 2, 40);
    
    // Roast text
    ctx.fillStyle = 'white';
    ctx.font = '20px Inter, sans-serif';
    ctx.textAlign = 'center';
    
    // Word wrap
    const words = state.currentRoast.split(' ');
    let line = '';
    let y = 200;
    const maxWidth = canvas.width - 60;
    
    for (let word of words) {
        const testLine = line + word + ' ';
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth) {
            ctx.fillText('"' + line.trim() + '"', canvas.width / 2, y);
            line = word + ' ';
            y += 30;
        } else {
            line = testLine;
        }
    }
    ctx.fillText('"' + line.trim() + '"', canvas.width / 2, y);
    
    // Footer
    ctx.fillStyle = '#ff2d6d';
    ctx.font = 'bold 16px Inter, sans-serif';
    ctx.fillText('roastmyface.ai', canvas.width / 2, canvas.height - 30);
    
    // Download
    const link = document.createElement('a');
    link.download = 'my-roast.png';
    link.href = canvas.toDataURL();
    link.click();
    
    showToast('Roast image downloaded!');
}

// ============================================
// Referral System
// ============================================
function initReferral() {
    // Generate or get referral code
    let code = localStorage.getItem('referralCode');
    if (!code) {
        code = generateReferralCode();
        localStorage.setItem('referralCode', code);
    }
    state.referralCode = code;
    
    // Update referral link
    const baseUrl = window.location.origin + window.location.pathname;
    elements.referralLink.value = `${baseUrl}?ref=${code}`;
    
    // Load stats
    const referralStats = JSON.parse(localStorage.getItem('referralStats') || '{"count": 0, "clicks": 0}');
    elements.referralCount.textContent = referralStats.count;
    elements.referralClicks.textContent = referralStats.clicks;
    
    // Track incoming referrals
    const urlParams = new URLSearchParams(window.location.search);
    const ref = urlParams.get('ref');
    if (ref && ref !== code) {
        trackReferralClick(ref);
    }
}

function trackReferralClick(refCode) {
    // In a real app, this would hit an API
    console.log('Referral click from:', refCode);
}

function copyReferralLink() {
    navigator.clipboard.writeText(elements.referralLink.value).then(() => {
        showToast('Referral link copied!');
    });
}

// ============================================
// Waitlist
// ============================================
function handleWaitlistSubmit(e) {
    e.preventDefault();
    
    const email = elements.waitlistEmail.value;
    
    // Store in localStorage (in real app, send to API)
    const waitlist = JSON.parse(localStorage.getItem('waitlist') || '[]');
    if (!waitlist.includes(email)) {
        waitlist.push(email);
        localStorage.setItem('waitlist', JSON.stringify(waitlist));
    }
    
    // Show success
    elements.waitlistForm.classList.add('hidden');
    elements.waitlistSuccess.classList.remove('hidden');
    
    showToast('You\'re on the waitlist! 🔥');
}

// ============================================
// Event Listeners
// ============================================
function initEventListeners() {
    // Hero CTA
    elements.startRoastBtn.addEventListener('click', () => {
        scrollToElement(document.getElementById('upload-section'));
    });
    
    elements.howItWorksBtn.addEventListener('click', () => {
        scrollToElement(document.getElementById('upload-section'));
    });
    
    // Generate roast
    elements.generateRoastBtn.addEventListener('click', generateRoast);
    
    // Share buttons
    elements.shareTwitter.addEventListener('click', shareOnTwitter);
    elements.copyLink.addEventListener('click', copyLinkToClipboard);
    elements.downloadImage.addEventListener('click', downloadRoastImage);
    
    // Result actions
    elements.roastAgainBtn.addEventListener('click', () => {
        resetUpload();
        scrollToElement(document.getElementById('upload-section'));
    });
    
    elements.roastFriendBtn.addEventListener('click', () => {
        scrollToElement(document.getElementById('referral-section'));
    });
    
    // Referral
    elements.copyReferral.addEventListener('click', copyReferralLink);
    
    // Waitlist
    elements.waitlistForm.addEventListener('submit', handleWaitlistSubmit);
}

// ============================================
// Initialization
// ============================================
function init() {
    console.log('🔥 RoastMyFace initialized');
    
    initUpload();
    initEventListeners();
    initReferral();
    animateCounter();
}

// Start when DOM is ready
document.addEventListener('DOMContentLoaded', init);
