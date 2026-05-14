# URL HUNT

A complete Full-Stack AI-Powered Phishing URL Detection Web Application. Designed for a SOC dashboard-like cybersecurity showcase.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Recharts
- **Backend**: FastAPI, Python, Scikit-learn, Pandas

## Setup Instructions

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # On Windows
   venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Train the ML model:
   ```bash
   python ml/train_model.py
   ```
5. Run the FastAPI server:
   ```bash
   uvicorn app.main:app --reload
   ```
   The backend will start at `http://localhost:8000`.

### 2. Frontend Setup

1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend will start at `http://localhost:5173`.

## Features
- Real-time ML-powered URL threat detection
- SOC Dashboard with live mock attack feed and threat analytics
- Premium glassmorphism UI with cyber-neon accents
- Fully responsive design
