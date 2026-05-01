// Mobile Menu Toggle Function
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Scroll to Inventory Section
function scrollToInventory() {
    const inventorySection = document.getElementById('inventory');
    inventorySection.scrollIntoView({ behavior: 'smooth' });
}

// Monthly Payment Calculator Function
function calculatePayment() {
    // Get input values
    const carPrice = parseFloat(document.getElementById('carPrice').value);
    const downPayment = parseFloat(document.getElementById('downPayment').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value);
    const loanTerm = parseFloat(document.getElementById('loanTerm').value);
    
    // Validate inputs
    if (isNaN(carPrice) || isNaN(downPayment) || isNaN(interestRate) || isNaN(loanTerm)) {
        document.getElementById('result').innerHTML = '⚠️ Please enter valid numbers in all fields';
        document.getElementById('result').style.color = '#e74c3c';
        return;
    }
    
    if (carPrice <= 0 || loanTerm <= 0) {
        document.getElementById('result').innerHTML = '⚠️ Price and loan term must be greater than 0';
        document.getElementById('result').style.color = '#e74c3c';
        return;
    }
    
    if (downPayment >= carPrice) {
        document.getElementById('result').innerHTML = '⚠️ Down payment must be less than vehicle price';
        document.getElementById('result').style.color = '#e74c3c';
        return;
    }
    
    // Calculate loan amount
    const loanAmount = carPrice - downPayment;
    
    // Convert annual interest rate to monthly and decimal
    const monthlyRate = (interestRate / 100) / 12;
    
    // Calculate monthly payment using loan payment formula
    // M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1]
    let monthlyPayment;
    
    if (monthlyRate === 0) {
        // If no interest, simple division
        monthlyPayment = loanAmount / loanTerm;
    } else {
        monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, loanTerm)) / 
                        (Math.pow(1 + monthlyRate, loanTerm) - 1);
    }
    
    // Calculate total payment and interest
    const totalPayment = monthlyPayment * loanTerm;
    const totalInterest = totalPayment - loanAmount;
    
    // Display result with animation
    const resultDiv = document.getElementById('result');
    resultDiv.style.color = '#27ae60';
    resultDiv.innerHTML = `
        <div style="line-height: 1.8;">
            <div style="font-size: 1.4rem; color: #2c3e50; margin-bottom: 10px;">
                💰 Monthly Payment: <span style="color: #27ae60;">Rs ${monthlyPayment.toFixed(2)}</span>
            </div>
            <div style="font-size: 0.95rem; color: #666;">
                Total Amount: Rs ${totalPayment.toFixed(2)} | 
                Total Interest: Rs ${totalInterest.toFixed(2)}
            </div>
        </div>
    `;
    
    // Add a subtle animation effect
    resultDiv.style.animation = 'none';
    setTimeout(() => {
        resultDiv.style.animation = 'fadeIn 0.5s ease-in';
    }, 10);
}

function toggleChatbot() {
    const chatbot = document.getElementById('chatbot');
    chatbot.classList.toggle('active');

    if (chatbot.classList.contains('active')) {
        const chatInput = document.getElementById('chatInput');
        chatInput.focus();
    }
}

function appendChatMessage(sender, message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageElement = document.createElement('div');
    messageElement.className = `chat-message ${sender}`;
    messageElement.textContent = message;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(userText) {
    const text = userText.toLowerCase();

    if (text.includes('price') || text.includes('cost') || text.includes('inventory')) {
        return 'You can check live prices in the Current Inventory section. I can also help you estimate monthly payments.';
    }

    if (text.includes('finance') || text.includes('loan') || text.includes('payment')) {
        return 'Use the Monthly Payment Calculator in the Contact section. For custom plans, call us at 077-177 7700.';
    }

    if (text.includes('contact') || text.includes('phone') || text.includes('email')) {
        return 'You can reach us at 077-177 7700 or email Irahandaimporters@irm.lk.';
    }

    if (text.includes('open') || text.includes('hour') || text.includes('time')) {
        return 'Our working hours are Monday to Saturday, 9:00 AM to 7:00 PM.';
    }

    if (text.includes('location') || text.includes('address') || text.includes('where')) {
        return 'Visit us at No 10, Mathugama Road, Horana, Sri Lanka.';
    }

    if (text.includes('hello') || text.includes('hi')) {
        return 'Hello! How can I assist you today with vehicles or financing?';
    }

    return 'I can help with inventory, financing, contact details, location, and opening hours. Try asking one of those.';
}

function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    const userMessage = chatInput.value.trim();

    if (!userMessage) {
        return;
    }

    appendChatMessage('user', userMessage);
    chatInput.value = '';

    setTimeout(() => {
        const reply = getBotReply(userMessage);
        appendChatMessage('bot', reply);
    }, 300);
}

// Add smooth scrolling to all anchor links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal links
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    
                    // Close mobile menu if open
                    const navLinks = document.querySelector('.nav-links');
                    navLinks.classList.remove('active');
                }
            }
        });
    });
    
    // Add keyboard support for calculator
    const inputs = document.querySelectorAll('.calc-inputs input');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculatePayment();
            }
        });
    });

    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
    
    // Animate feature cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        observer.observe(card);
    });
});

// Add window resize handler for responsive features
window.addEventListener('resize', function() {
    const navLinks = document.querySelector('.nav-links');
    if (window.innerWidth > 768) {
        navLinks.classList.remove('active');
    }
});

// Console message for developers
console.log('%c🚗 Ira Handa Importers Website', 'color: #f39c12; font-size: 20px; font-weight: bold;');
console.log('%cDeveloped with HTML, CSS, and JavaScript', 'color: #3498db; font-size: 14px;');
