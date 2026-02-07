// Bank Fraud Protection Website - JavaScript

// Module Details Data
const moduleDetails = {
    phishing: {
        title: '📧 Email Phishing - Complete Guide',
        content: `
            <h3>What is Email Phishing?</h3>
            <p>Email phishing is a fraudulent technique where scammers send fake emails impersonating banks or trusted organizations to trick you into revealing sensitive information.</p>
            
            <h3>How to Identify Phishing Emails:</h3>
            <ul>
                <li><strong>Sender Email Address:</strong> Real banks use official domains (e.g., @sbi.co.in). Check carefully for slight variations like @sbi-security.com</li>
                <li><strong>Urgent Action Messages:</strong> "Account locked!" or "Verify immediately!" are common red flags</li>
                <li><strong>Suspicious Links:</strong> Hover over links (don't click!) to see the actual URL. It should match the bank's website</li>
                <li><strong>Generic Greetings:</strong> "Dear Customer" instead of your name is suspicious</li>
                <li><strong>Grammar & Spelling:</strong> Professional banks rarely have errors</li>
                <li><strong>Requests for Sensitive Info:</strong> Banks NEVER ask for passwords, PINs, or OTPs via email</li>
            </ul>
            
            <div class="example-box">
                <strong>❌ FAKE EMAIL EXAMPLE:</strong>
                <p>From: security-alert@paypal-bank.com</p>
                <p>Subject: URGENT! Verify Your Account NOW</p>
                <p>Body includes suspicious link asking to "confirm credentials"</p>
            </div>
            
            <div class="example-box">
                <strong>✓ REAL BANK EMAIL:</strong>
                <p>From: alerts@sbi.co.in (official domain)</p>
                <p>Clear subject with specific transaction details</p>
                <p>No links to click, asks you to call official number</p>
            </div>
            
            <h3>What to Do:</h3>
            <ul>
                <li>Never click links in unsolicited emails</li>
                <li>Go directly to bank's website by typing the URL</li>
                <li>Call your bank using the number on your passbook</li>
                <li>Report phishing emails to your bank</li>
                <li>Delete the email</li>
            </ul>
        `
    },
    card: {
        title: '💳 Card & ATM Fraud - Protection Guide',
        content: `
            <h3>Types of Card Fraud:</h3>
            
            <h3>1. Card Skimming</h3>
            <p>Fraudsters attach devices to ATMs or card readers to steal card data when you swipe or insert your card.</p>
            <ul>
                <li>Check ATM before using - look for loose parts or cameras</li>
                <li>Use ATMs in well-lit, secure locations</li>
                <li>Use ATMs inside bank branches when possible</li>
            </ul>
            
            <h3>2. Card Cloning</h3>
            <p>Your card details are copied to create duplicate cards used for fraudulent transactions.</p>
            <ul>
                <li>Monitor bank statements regularly</li>
                <li>Never share card details on suspicious websites</li>
                <li>Use online shopping only on secure websites (https://)</li>
            </ul>
            
            <h3>3. Contactless Fraud</h3>
            <p>Thieves use card readers to steal data from contactless cards without your knowledge.</p>
            <ul>
                <li>Keep card in RFID-blocking wallet</li>
                <li>Don't let card out of sight during payments</li>
                <li>Check contactless transaction limits with your bank</li>
            </ul>
            
            <div class="warning-box">
                <strong>⚠️ IMPORTANT:</strong> Always cover the keypad while entering PIN. No bank employee should ever see your PIN.
            </div>
            
            <h3>Safety Tips:</h3>
            <ul>
                <li>Enable transaction alerts on your card</li>
                <li>Set spending limits on your card</li>
                <li>Keep card in a safe place</li>
                <li>Report lost/stolen card immediately</li>
                <li>Never write PIN on card</li>
            </ul>
        `
    },
    upi: {
        title: '📱 UPI & Digital Payment Fraud - Stay Safe',
        content: `
            <h3>Common UPI Scams:</h3>
            
            <h3>1. Fake QR Codes</h3>
            <p>Scammers replace original QR codes (on stores, bills) with fake ones that redirect payment to their account.</p>
            <ul>
                <li>Scan QR codes only from trusted sources</li>
                <li>Verify merchant name matches receiver's name</li>
                <li>When in doubt, ask merchant to confirm</li>
            </ul>
            
            <h3>2. Reverse Payment Scam</h3>
            <p>"Your payment failed, click here to retry" - a trick to get you to send money.</p>
            <ul>
                <li>Only trust payment confirmations in the UPI app</li>
                <li>Never click links asking to "retry payment"</li>
                <li>Always check account balance after transaction</li>
            </ul>
            
            <h3>3. Request Approval Fraud</h3>
            <p>Someone sends a UPI request for a large amount, hoping you'll approve by mistake.</p>
            <ul>
                <li>Always verify who is requesting money</li>
                <li>Be cautious of unusual requests</li>
                <li>Don't approve requests you don't recognize</li>
            </ul>
            
            <div class="example-box">
                <strong>🔒 Safe UPI Practices:</strong>
                <p>✓ Never share your UPI PIN with anyone</p>
                <p>✓ Don't share payment screenshots</p>
                <p>✓ Verify amount before confirming payment</p>
                <p>✓ Keep your phone updated with latest apps</p>
            </div>
        `
    },
    online: {
        title: '💻 Online Banking Threats - Secure Your Account',
        content: `
            <h3>Common Online Banking Threats:</h3>
            
            <h3>1. Fake Banking Websites</h3>
            <p>Phishing websites that look exactly like your bank but capture your login credentials.</p>
            <ul>
                <li>Always type the URL directly in browser</li>
                <li>Use bookmarks instead of clicking links</li>
                <li>Check for HTTPS and padlock icon</li>
                <li>Verify the domain carefully</li>
            </ul>
            
            <h3>2. Malware & Keyloggers</h3>
            <p>Malicious software that captures passwords and transaction details.</p>
            <ul>
                <li>Keep antivirus software updated</li>
                <li>Don't download from suspicious sources</li>
                <li>Use security software for banking</li>
                <li>Avoid public WiFi for banking</li>
            </ul>
            
            <h3>3. Session Hijacking</h3>
            <p>Attackers intercept your banking session to perform unauthorized transactions.</p>
            <ul>
                <li>Always logout completely</li>
                <li>Don't leave banking session unattended</li>
                <li>Use VPN on public networks</li>
                <li>Clear browser cache after banking</li>
            </ul>
            
            <div class="warning-box">
                <strong>⚠️ BEST PRACTICES:</strong>
                <p>Use strong passwords (mix of upper, lower, numbers, symbols)</p>
                <p>Enable two-factor authentication</p>
                <p>Update browser and operating system regularly</p>
                <p>Use original bank apps, not third-party</p>
            </div>
        `
    },
    social: {
        title: '☎️ Social Engineering & Fake Calls - Recognize Manipulation',
        content: `
            <h3>What is Social Engineering?</h3>
            <p>Manipulation tactics used by fraudsters to trick you into revealing confidential information.</p>
            
            <h3>Common Tactics:</h3>
            
            <h3>1. Authority Impersonation</h3>
            <p>"Hello, I'm from your bank's security department" - A fake caller tries to sound official.</p>
            <ul>
                <li>Legitimate banks never call asking for passwords or OTPs</li>
                <li>Hang up and call the bank's official number</li>
                <li>Ask for caller's name and ID number</li>
                <li>Verify by calling back the bank</li>
            </ul>
            
            <h3>2. Urgency & Fear Tactics</h3>
            <p>"Your account will be closed!" creates panic to make you act hastily.</p>
            <ul>
                <li>Take time to verify information</li>
                <li>Don't make decisions under pressure</li>
                <li>Real banks give you time to resolve issues</li>
            </ul>
            
            <h3>3. Trust Building</h3>
            <p>Fraudsters build rapport to gain your confidence before asking for sensitive info.</p>
            <ul>
                <li>Be skeptical of unexpected contacts</li>
                <li>Never share personal details with unknown callers</li>
                <li>Verify identity independently</li>
            </ul>
            
            <div class="example-box">
                <strong>❌ RED FLAGS IN CALLS:</strong>
                <p>• Asking for password or OTP</p>
                <p>• Requesting to use remote desktop software</p>
                <p>• Creating urgency and panic</p>
                <p>• Asking you to transfer money</p>
            </div>
            
            <h3>How to Protect Yourself:</h3>
            <ul>
                <li>Never share sensitive information on calls</li>
                <li>Always verify caller's identity</li>
                <li>Call your bank directly if unsure</li>
                <li>Trust your gut feeling</li>
                <li>Report suspicious calls to police</li>
            </ul>
        `
    },
    security: {
        title: '🔐 Account Security & Recovery - Secure Your Future',
        content: `
            <h3>Building a Secure Account:</h3>
            
            <h3>1. Strong Passwords</h3>
            <ul>
                <li>At least 12 characters long</li>
                <li>Mix of uppercase, lowercase, numbers, special characters</li>
                <li>Avoid using personal information</li>
                <li>Use unique passwords for each account</li>
                <li>Use a password manager to store securely</li>
            </ul>
            
            <h3>2. Two-Factor Authentication (2FA)</h3>
            <p>Adds an extra security layer by requiring a second verification method.</p>
            <ul>
                <li>Enable on all important accounts</li>
                <li>Use authenticator apps (more secure than SMS)</li>
                <li>Save backup codes in safe location</li>
                <li>Don't share 2FA codes with anyone</li>
            </ul>
            
            <h3>3. Account Monitoring</h3>
            <ul>
                <li>Check statements weekly for unauthorized transactions</li>
                <li>Set up transaction alerts</li>
                <li>Review login activity regularly</li>
                <li>Update contact information if changed</li>
            </ul>
            
            <h3>If Your Account is Compromised:</h3>
            <ul>
                <li><strong>Step 1:</strong> Change password immediately from secure device</li>
                <li><strong>Step 2:</strong> Contact your bank immediately</li>
                <li><strong>Step 3:</strong> Block compromised cards</li>
                <li><strong>Step 4:</strong> Check credit report</li>
                <li><strong>Step 5:</strong> File police report</li>
                <li><strong>Step 6:</strong> Monitor account closely</li>
            </ul>
            
            <div class="warning-box">
                <strong>⚠️ RECOVERY TIPS:</strong>
                <p>Keep evidence of all unauthorized transactions</p>
                <p>Document all communication with bank</p>
                <p>File FIR with cybercrime cell</p>
                <p>Consider credit freeze on all bureaus</p>
            </div>
        `
    }
};

// Open Module Details
function openModuleDetail(moduleId) {
    const module = moduleDetails[moduleId];
    if (module) {
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `<div class="module-detail"><h2>${module.title}</h2>${module.content}</div>`;
        document.getElementById('moduleModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close Module Details
function closeModuleDetail() {
    document.getElementById('moduleModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside content
window.addEventListener('click', (e) => {
    const modal = document.getElementById('moduleModal');
    if (e.target === modal) {
        closeModuleDetail();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModuleDetail();
    }
});

// Show analysis for simulator cases
function showAnalysis(message, isCorrect) {
    const caseNumber = event.target.closest('.case-study').querySelector('h3').textContent.match(/\d/)[0];
    const analysisDiv = document.getElementById(`analysis-${caseNumber}`);
    
    analysisDiv.textContent = message;
    
    if (isCorrect) {
        analysisDiv.classList.remove('error');
        analysisDiv.classList.add('success');
        setTimeout(() => {
            analysisDiv.style.animation = 'none';
            setTimeout(() => {
                analysisDiv.style.animation = 'slideDown 0.3s ease-out';
            }, 10);
        }, 0);
    } else {
        analysisDiv.classList.remove('success');
        analysisDiv.classList.add('error');
        setTimeout(() => {
            analysisDiv.style.animation = 'none';
            setTimeout(() => {
                analysisDiv.style.animation = 'slideDown 0.3s ease-out';
            }, 10);
        }, 0);
    }
}

// Smooth scroll for navigation links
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

// Navbar shadow on scroll
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `slideInUp 0.6s ease-out ${index * 0.1}s both`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.module-card, .case-study, .faq-item, .step').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Add animations to styles
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(styleSheet);

// Button ripple effect
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.classList.contains('btn') || this.classList.contains('btn-explore') || 
            this.classList.contains('btn-fake') || this.classList.contains('btn-real')) {
            
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            ripple.style.background = 'rgba(255, 255, 255, 0.5)';
            ripple.style.borderRadius = '50%';
            ripple.style.pointerEvents = 'none';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'rippleEffect 0.6s ease-out';

            if (getComputedStyle(this).position === 'static') {
                this.style.position = 'relative';
            }

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        }
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Track section views
function trackSectionView(sectionName) {
    console.log(`User viewed: ${sectionName}`);
}

// Intersection observer for section tracking
const sectionTracker = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            if (sectionId) {
                trackSectionView(sectionId);
            }
        }
    });
}, { threshold: 0.25 });

document.querySelectorAll('section[id]').forEach(section => {
    sectionTracker.observe(section);
});

// Scroll to top button functionality
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // You can add a "scroll to top" button here if needed
    if (scrollTop > 300) {
        // Show scroll-to-top button
    } else {
        // Hide scroll-to-top button
    }
});

// Mobile menu handling
document.addEventListener('DOMContentLoaded', () => {
    const navMenu = document.querySelector('.nav-menu');
    
    // Close menu when link is clicked
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.style.display = 'none';
            setTimeout(() => {
                navMenu.style.display = '';
            }, 100);
        });
    });
});

// Keyboard accessibility
document.addEventListener('keydown', (e) => {
    // Escape key to close any modals (if you add them)
    if (e.key === 'Escape') {
        // Handle escape key
    }
    
    // Focus management for tabs
    if (e.key === 'Tab') {
        // Handle tab navigation
    }
});

// Log page load
console.log('%c🛡️ BankShield Pro - Protect Yourself from Bank Fraud', 'font-size: 16px; color: #e74c3c; font-weight: bold;');
console.log('%cEmergency Helpline: 1930', 'font-size: 14px; color: #f39c12;');
console.log('%cCybercrime Portal: https://cybercrime.gov.in', 'font-size: 14px; color: #3498db;');

// Initialize page
window.addEventListener('load', () => {
    console.log('BankShield Pro loaded successfully');
    
    // Animate hero on page load
    const heroText = document.querySelector('.hero-text');
    const heroVisual = document.querySelector('.hero-visual');
    
    if (heroText) heroText.style.animation = 'slideInLeft 0.8s ease-out';
    if (heroVisual) heroVisual.style.animation = 'slideInRight 0.8s ease-out';
});

// Performance optimization - Lazy load images if needed
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add print-friendly styles
const printStyle = document.createElement('style');
printStyle.textContent = `
    @media print {
        .navbar, .hero-cta, button {
            display: none;
        }
        
        body {
            background: white;
        }
    }
`;
document.head.appendChild(printStyle);
