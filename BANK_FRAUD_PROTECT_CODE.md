# BankShield Pro - Bank Fraud Protection Website

## Website URL
http://localhost:5000/bank-fraud-protect.html

## Files Required

### 1. bank-fraud-protect.html (Main HTML File)
- 507 lines of complete HTML structure
- Includes navigation, hero section, learning modules, protection tips, simulator, emergency contacts, and FAQ

### 2. bank-fraud-protect.css (Complete Styling)
- 1025 lines of responsive CSS
- Animations: float, pulse, fadeIn, slideUp, bounce
- Gradient backgrounds and modern design
- Media queries for mobile responsiveness

### 3. bank-fraud-protect.js (Interactive JavaScript)
- 566 lines of functionality
- Modal system for learning modules
- Fraud detection simulator
- Smooth scrolling and animations
- Intersection observers for scroll effects

## Key Features

### Sections:
1. **Hero Section** - Title and call-to-action buttons
2. **Statistics** - Key fraud statistics
3. **Learning Modules** - 6 fraud types with "Learn More" buttons
4. **Protection Tips** - DO'S and DON'Ts organized in cards
5. **Fraud Simulator** - Test your detection skills with 3 case studies
6. **Emergency Response** - 6-step guide if defrauded
7. **FAQ** - Frequently asked questions
8. **Footer** - Emergency contacts and links

### DO'S and DON'Ts Cards (2-Column Layout):
- **Left Column (Green)**: 4 DO cards
  - DO'S - Passwords & Access
  - DO'S - Transaction Safety
  - DO'S - Device & Network
  - DO'S - Emergency Response

- **Right Column (Red)**: 4 DON'T cards
  - DON'T'S - Sensitive Information
  - DON'T'S - Suspicious Activities
  - DON'T'S - Card & Device Safety
  - DON'T'S - Security Warnings

Each card contains exactly 4 specific tips.

### Learning Modules (6 Types):
1. 📧 Email Phishing
2. 💳 Card & ATM Fraud
3. 📱 UPI & Digital Payment Fraud
4. 🏦 Online Banking Fraud
5. 🎭 Social Engineering
6. 🔐 Account Compromise

Each module has a "Learn More" button that opens a detailed modal with:
- Complete description
- Identification tips
- Safety guidelines
- Examples
- Real-world scenarios

### Interactive Features:
- Smooth scroll navigation
- Modal system for detailed learning
- Ripple effects on buttons
- Hover animations on cards
- Intersection observers for scroll animations
- Responsive design (mobile, tablet, desktop)
- Emergency helpline numbers

## Color Scheme
- Primary: #2c3e50 (Dark blue-gray)
- Secondary: #e74c3c (Red - for DON'Ts)
- Accent: #3498db (Bright blue)
- Success: #27ae60 (Green - for DO's)

## Responsive Breakpoints
- Mobile: ≤ 480px
- Tablet: ≤ 768px
- Desktop: 1200px max-width

## How to Access
1. Ensure server is running: `node server.js`
2. Navigate to: http://localhost:5000/bank-fraud-protect.html
3. Use navigation menu to explore all sections
4. Click "Learn More" buttons to open detailed modals
5. Test fraud detection skills in the simulator
6. Find emergency contacts at the bottom

## File Locations
```
Bank_Froud/
├── public/
│   ├── bank-fraud-protect.html (Main page)
│   ├── bank-fraud-protect.css (Styles)
│   ├── bank-fraud-protect.js (Functionality)
│   └── index.html (Login page)
├── server.js (Backend)
└── package.json (Dependencies)
```

## Navigation
- Home: Scrolls to hero section
- Learn: Opens learning modules section
- Protection: Shows DO'S/DON'Ts cards
- Test Your Skills: Opens fraud simulator
- Emergency: Shows emergency response guide

## JavaScript Functionality
- `openModuleDetail(moduleId)`: Opens modal with selected module details
- `closeModuleDetail()`: Closes the modal
- `showAnalysis(message, isCorrect)`: Shows simulator analysis
- Automatic smooth scrolling for all navigation links
- Navbar shadow effect on scroll
- Button ripple effects on click
