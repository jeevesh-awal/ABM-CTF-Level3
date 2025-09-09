// Main JavaScript for ABM CTF

// Global variablInitialize page
document.addEventListener('DOMContentLoaded', function() {

    initializeNavigation();
});

// Navigation functions
function scrollToChallenges() {
    document.getElementById('challenges').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function openChallenge(challengeFile) {
    window.location.href = challengeFile;
}

function goHome() {
    window.location.href = 'index.html';
}

// Score management


// Flag validation
function validateFlag(inputFlag, correctFlag, challengeId, points) {
    const resultDiv = document.getElementById('result-message');
    
    if (inputFlag.trim() === correctFlag) {
        const isNewCompletion = addScore(points, challengeId);
        
        if (isNewCompletion) {
            resultDiv.innerHTML = `
                <div class="result-message success">
                    🎉 Correct! Flag accepted. You earned ${points} points!
                </div>
            `;
        } else {
            resultDiv.innerHTML = `
                <div class="result-message success">
                    ✅ Correct flag! (Already completed)
                </div>
            `;
        }
        
        // Add celebration effect
        createCelebration();
        
    } else {
        resultDiv.innerHTML = `
            <div class="result-message error">
                ❌ Incorrect flag. Try again!
            </div>
        `;
    }
}

// Celebration effect
function createCelebration() {
    // Create confetti effect
    for (let i = 0; i < 50; i++) {
        createConfetti();
    }
}

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = '-10px';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = ['#00ff41', '#ff6b35', '#00ccff', '#9b59b6'][Math.floor(Math.random() * 4)];
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    
    document.body.appendChild(confetti);
    
    const animation = confetti.animate([
        { transform: 'translateY(-10px) rotate(0deg)', opacity: 1 },
        { transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: Math.random() * 2000 + 1000,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    animation.onfinish = () => confetti.remove();
}

// Navigation highlighting
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Challenge-specific functions
function submitFlag(challengeId, correctFlag, points) {
    const flagInput = document.getElementById('flag-input');
    const inputFlag = flagInput.value;
    
    validateFlag(inputFlag, correctFlag, challengeId, points);
}

// Utility functions for specific challenges
function decodeBase64(encodedString) {
    try {
        return atob(encodedString);
    } catch (e) {
        return null;
    }
}

function caesarCipher(text, shift) {
    return text.replace(/[a-zA-Z]/g, function(char) {
        const start = char <= 'Z' ? 65 : 97;
        return String.fromCharCode(((char.charCodeAt(0) - start + shift) % 26) + start);
    });
}

// SQL Injection simulation
function simulateLogin(username, password) {
    // Simulate vulnerable login
    const query = `SELECT * FROM users WHERE username='${username}' AND password='${password}'`;
    
    // Check for basic SQL injection patterns
    if (username.includes("'") || password.includes("'")) {
        if (username.includes("OR") || password.includes("OR") || 
            username.includes("--") || password.includes("--") ||
            username.includes("1=1") || password.includes("1=1")) {
            return true; // Login bypassed
        }
    }
    
    // Check for legitimate credentials (weak password)
    if (username === 'admin' && password === 'password123') {
        return true;
    }
    
    return false;
}

// Initialize challenge-specific elements
function initializeChallenge() {
    // Add any challenge-specific initialization here
    console.log('Challenge initialized');
}

// Export functions for use in challenge pages
window.CTF = {
    submitFlag,
    validateFlag,
    goHome,
    decodeBase64,
    caesarCipher,
    simulateLogin,
    initializeChallenge
};

