# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

Tech.Care Patient Management Dashboard
A modern, full-featured healthcare patient management system built with React, Tailwind CSS, and Recharts. This application provides healthcare professionals with comprehensive patient data visualization, real-time vital signs monitoring, and intuitive diagnostic history tracking.
✨ Features

Patient Management - Browse and select from a comprehensive patient list with profile information
Blood Pressure Monitoring - Interactive line charts displaying systolic and diastolic blood pressure trends over time
Vital Signs Dashboard - Real-time monitoring of respiratory rate, temperature, and heart rate with visual indicators
Diagnostic History - Complete patient diagnosis records with status tracking
Lab Results Integration - Quick access to patient lab reports with download functionality
Responsive Design - Fully responsive interface optimized for desktop and tablet devices
Secure API Integration - RESTful API integration with Basic Authentication

🚀 Tech Stack

Frontend Framework: React 18+ with Hooks
Styling: Tailwind CSS
Charts: Recharts (React charting library)
Icons: Lucide React
API: RESTful API with Basic Authentication
State Management: React useState/useEffect

📦 Installation
bash# Clone the repository
git clone https://github.com/yourusername/techcare-patient-dashboard.git

# Navigate to project directory

cd techcare-patient-dashboard

# Install dependencies

npm install

# Start development server

npm start
🔧 Configuration
The application connects to the Coalition Technologies Patient Data API:
javascriptAPI Endpoint: https://fedskillstest.coalitiontechnologies.workers.dev
Authentication: Basic Auth (credentials included in code)
📱 Features Overview
Patient Dashboard

View all registered patients with profile pictures
Filter and search through patient records
Quick access to patient demographics

Diagnosis History

Blood Pressure Tracking: Visual representation of BP trends with systolic/diastolic values
Vital Signs Monitoring: Current readings for respiratory rate, temperature, and heart rate
Historical Data: Access to 6+ months of patient health records

Patient Profile

Comprehensive patient information
Contact details and emergency contacts
Insurance provider information
Date of birth and demographic data

Lab Results

Downloadable lab reports
Organized by test type (Blood Tests, CT Scans, X-Rays, etc.)
Quick access interface

🎨 Design System

Primary Color: Cyan (#01F0FF)
Typography: System fonts with clear hierarchy
Layout: Three-column responsive grid
Components: Reusable card-based UI elements
Icons: Lucide React icon library

🔒 Security

Basic Authentication implementation
Secure API communication
Error handling and validation
Protected patient data display

📊 Data Visualization
The dashboard uses Recharts to display:

Line charts for blood pressure trends
Color-coded systolic (pink) and diastolic (purple) values
Interactive tooltips and data points
Responsive chart containers

🌐 Browser Support

Chrome (latest)
Firefox (latest)
Safari (latest)
Edge (latest)

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
👨‍💻 Developer
Built as part of the Coalition Technologies Frontend Skills Test
🤝 Contributing
Contributions, issues, and feature requests are welcome!
📧 Contact
For questions or feedback, please open an issue on GitHub.

Note: This is a demonstration project built for educational and assessment purposes. It uses a test API provided by Coalition Technologies.
