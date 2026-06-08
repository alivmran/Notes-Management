# Notes Management App

A premium, full-stack SaaS-style Notes Management application built using the MEAN stack (MongoDB, Express, Angular, Node.js). 

This application provides a highly polished, minimalistic user interface equipped with advanced productivity features designed for a seamless note-taking experience.

## ✨ Features

- **Robust Authentication (JWT)**: Secure user registration and login. Your notes are 100% private and securely tied to your account.
- **Rich Text Editor**: Powered by `ngx-quill`, format your notes exactly the way you want them (bold, italics, headers, lists, etc).
- **Dark & Light Mode**: A beautifully crafted UI that supports a fully responsive dark mode with a simple toggle switch.
- **Smart Tagging**: Categorize your notes effortlessly using comma-separated tags.
- **Pin to Top**: Mark your most important notes as "Pinned" so they always stay at the top of your dashboard.
- **Real-time Search & Filtering**: Instantly search through your note titles and content, or filter your dashboard by clicking on active tags.

## 📸 Screenshots

### Home Dashboard
![Home Dashboard](./screenshots/dashboard.png)

### Create/Edit Note
![Create Note](./screenshots/create-note.png)

## 👥 Group Members

| Name |
| :--- |
| Syed Ali Imran |
| Sibtain Ahmed |
| Abdul Rafay |

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- MongoDB URI (configured in `backend/.env`)

### Installation

1. Navigate to the backend directory and install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Start the backend server:
   ```bash
   node server.js
   ```
3. Open a new terminal, navigate to the frontend directory and install dependencies:
   ```bash
   cd frontend
   npm install
   ```
4. Start the Angular development server:
   ```bash
   npm start
   ```
5. Open your browser and navigate to `http://localhost:4200`.
