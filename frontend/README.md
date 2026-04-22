# Peenie - Skincare Rewards Platform

India's first skincare platform that rewards you for consistency. Earn Peenies with every routine, track your progress, and unlock exclusive benefits.

## 🚀 Quick Start for Team Members

### Prerequisites

Before you begin, ensure you have the following installed:

| Software | Version | Download Link |
|----------|---------|---------------|
| Node.js | v18+ | [https://nodejs.org/](https://nodejs.org/) |
| npm | v9+ | Comes with Node.js |
| Git | Latest | [https://git-scm.com/](https://git-scm.com/) |
| VS Code | Latest | [https://code.visualstudio.com/](https://code.visualstudio.com/) |

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/peenie-react.git
cd peenie-react


2. Install Dependencies
bash
npm install


4. Start Development Server
bash
npm start
The app will open at http://localhost:3000



📁 Project Structure
text
peenie-react/
├── public/                 # Static files
├── src/
│   ├── components/         # Reusable components
│   │   ├── Common/        # Button, Toast, ProtectedRoute
│   │   ├── Layout/        # Header, Footer, AnnouncementBar
│   │   └── Home/          # Homepage sections
│   ├── pages/             # Full pages
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── ProductsPage.jsx
│   │   ├── ProductDetailPage.jsx
│   │   ├── RoutinePage.jsx
│   │   ├── RewardsPage.jsx
│   │   ├── AboutPage.jsx
│   │   └── ContactPage.jsx
│   ├── context/           # React Context
│   │   └── AuthContext.jsx
│   ├── services/          # API services
│   │   └── api.js
│   ├── firebase/          # Firebase config
│   │   └── config.js
│   ├── styles/            # Global styles
│   │   └── global.css
│   ├── App.js
│   └── index.js
├── .env                   # Environment variables
├── package.json
└── README.md



 Development Commands
Command	Description
npm start	Start development server
npm run build	Build for production
npm test	Run tests
npm run eject	Eject from create-react-app
---------------------------------------------------------------------------------------------------------------
🔧 Troubleshooting
Common Issues & Solutions
1. "Module not found" error
bash
# Delete node_modules and reinstall
rm -rf node_modules
# Use different port
npm start -- --port 3001
-----------------------------------------------------------------------------------
Your Team Can Now Clone
bash
git clone https://github.com/richebiswas/E-commerce-for-makeup-skincare.git
cd E-commerce-for-makeup-skincare
npm install
npm start
npm install
2. Port 3000 already in use
bash

