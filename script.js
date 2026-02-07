// Global Variables
let currentUser = null;

// DOM Elements
const loginPage = document.getElementById('loginPage');
const dashboardPage = document.getElementById('dashboardPage');
const loginForm = document.getElementById('loginForm');
const addTransForm = document.getElementById('addTransForm');

// Page Navigation
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageName + 'Page').classList.add('active');
}

// Login Handler
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            currentUser = data.user;
            document.getElementById('userDisplay').textContent = currentUser.username + ' (' + currentUser.role + ')';
            showPage('dashboard');
            loadDashboard();
            loadTransactions();
            loadAlerts();
            loginForm.reset();
        } else {
            alert('Invalid credentials. Try admin/admin123');
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('Login failed. Please try again.');
    }
});

// Logout Handler
function logout() {
    currentUser = null;
    showPage('login');
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
}

// Show Section
function showSection(sectionName) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionName).classList.add('active');
    
    // Update menu active state
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Load Dashboard Stats
async function loadDashboard() {
    try {
        const response = await fetch('/api/stats');
        const stats = await response.json();
        
        document.getElementById('totalTrans').textContent = stats.totalTransactions;
        document.getElementById('flaggedTrans').textContent = stats.flaggedTransactions;
        document.getElementById('suspiciousTrans').textContent = stats.suspiciousTransactions;
        document.getElementById('totalAmount').textContent = '$' + stats.totalAmount.toLocaleString();
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// Load Transactions
async function loadTransactions() {
    try {
        const response = await fetch('/api/transactions');
        const transactions = await response.json();
        
        const tableBody = document.getElementById('transTable');
        tableBody.innerHTML = '';
        
        transactions.forEach(trans => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${trans.id}</td>
                <td>${trans.date}</td>
                <td>${trans.customer}</td>
                <td>${trans.merchant}</td>
                <td>$${trans.amount.toLocaleString()}</td>
                <td>
                    <span class="status-badge ${trans.status}">
                        ${trans.status.charAt(0).toUpperCase() + trans.status.slice(1)}
                    </span>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading transactions:', error);
    }
}

// Load Alerts
async function loadAlerts() {
    try {
        const response = await fetch('/api/alerts');
        const alerts = await response.json();
        
        const container = document.getElementById('alertsContainer');
        container.innerHTML = '';
        
        alerts.forEach(alert => {
            const card = document.createElement('div');
            card.className = `alert-card ${alert.severity}`;
            card.innerHTML = `
                <div class="alert-header">
                    <span class="alert-type">${alert.type}</span>
                    <span class="severity-badge ${alert.severity}">${alert.severity}</span>
                </div>
                <div class="alert-details">
                    <p><strong>Customer:</strong> ${alert.customer}</p>
                    <p><strong>Amount:</strong> $${alert.amount.toLocaleString()}</p>
                </div>
                <div class="alert-footer">
                    Detected on ${alert.date}
                </div>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading alerts:', error);
    }
}

// Add Transaction Handler
addTransForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const transaction = {
        date: document.getElementById('transDate').value,
        customer: document.getElementById('transCustomer').value,
        merchant: document.getElementById('transMerchant').value,
        amount: parseInt(document.getElementById('transAmount').value),
        status: document.getElementById('transStatus').value
    };
    
    try {
        const response = await fetch('/api/transactions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(transaction)
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Transaction added successfully!');
            addTransForm.reset();
            loadTransactions();
            loadDashboard();
        } else {
            alert('Failed to add transaction');
        }
    } catch (error) {
        console.error('Error adding transaction:', error);
        alert('Error adding transaction');
    }
});

// Search functionality
document.getElementById('searchTrans').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#transTable tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
});

// Initialize on page load
window.addEventListener('load', () => {
    showPage('login');
});
