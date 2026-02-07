// Cybersecurity Website JavaScript

// Quiz functionality
function submitQuiz() {
    const answers = {
        q1: 'b', // Report and delete
        q2: 'b', // Only when compromised
        q3: 'b', // Mix of characters
        q4: 'c', // VPN
        q5: 'a'  // Public WiFi for banking
    };

    let score = 0;
    let totalQuestions = 5;

    // Check answers
    for (let i = 1; i <= totalQuestions; i++) {
        const selected = document.querySelector(`input[name="q${i}"]:checked`);
        if (selected) {
            const options = document.querySelectorAll(`input[name="q${i}"]`);
            for (let j = 0; j < options.length; j++) {
                if (options[j].checked && String.fromCharCode(97 + j) === answers[`q${i}`]) {
                    score++;
                }
            }
        }
    }

    // Display result
    const resultDiv = document.getElementById('quiz-result');
    const percentage = (score / totalQuestions) * 100;

    if (percentage >= 80) {
        resultDiv.className = 'success';
        resultDiv.innerHTML = `
            <h3>🎉 Excellent! You scored ${score}/${totalQuestions} (${percentage}%)</h3>
            <p>You have a strong understanding of cybersecurity basics. Keep learning!</p>
        `;
    } else if (percentage >= 60) {
        resultDiv.className = 'success';
        resultDiv.innerHTML = `
            <h3>✓ Good! You scored ${score}/${totalQuestions} (${percentage}%)</h3>
            <p>You have decent knowledge. Review the material for better understanding.</p>
        `;
    } else {
        resultDiv.className = 'fail';
        resultDiv.innerHTML = `
            <h3>Study More! You scored ${score}/${totalQuestions} (${percentage}%)</h3>
            <p>We recommend reviewing the courses to improve your cybersecurity knowledge.</p>
        `;
    }

    // Scroll to result
    setTimeout(() => {
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

// Smooth scroll for all internal links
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

// Navbar highlight on scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Add animation to course cards on scroll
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

// Observe course cards
document.querySelectorAll('.course-card, .resource-card, .stat').forEach(el => {
    observer.observe(el);
});

// Add slide-up animation to styles
const style = document.createElement('style');
style.textContent = `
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

    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes float {
        0%, 100% {
            transform: translateY(0px);
        }
        50% {
            transform: translateY(-30px);
        }
    }
`;
document.head.appendChild(style);

// Button ripple effect
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple element
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.borderRadius = '50%';
        ripple.style.pointerEvents = 'none';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'rippleEffect 0.6s ease-out';

        // Add relative positioning to button if needed
        if (getComputedStyle(this).position === 'static') {
            this.style.position = 'relative';
        }

        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple effect animation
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

// Log page load
console.log('CyberShield Academy loaded successfully');
console.log('Learn cybersecurity essentials and protect yourself online!');

// Track user interactions for analytics (basic tracking)
function trackEvent(eventName) {
    console.log(`Event tracked: ${eventName}`);
}

// Track when user views different sections
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            if (sectionId) {
                trackEvent(`Viewed section: ${sectionId}`);
            }
        }
    });
}, { threshold: 0.25 });

document.querySelectorAll('section[id]').forEach(section => {
    sectionObserver.observe(section);
});
