# CredGenie AI 🧞‍♂️
### Autonomous Credit Intelligence Platform

CredGenie AI is an end-to-end AI-powered platform designed to revolutionize the credit appraisal process for SMEs. Built for the **National AI/ML Hackathon**, it automates document ingestion, financial ratio analysis, multi-dimensional credit scoring, and bank-grade Credit Appraisal Memo (CAM) generation.

---

## 🚀 Key Features

- **📄 Smart Data Ingestor**: Automated OCR and extraction from Balance Sheets, P&L statements, and GST returns using `pdfplumber` and `Tesseract OCR`.
- **📊 Financial Analyzer**: Computes 6+ critical credit metrics including DSCR, Debt-to-Equity, and EBITDA margins with automated grading.
- **🛡 Hybrid Scoring Engine**: A sophisticated scoring model that combines financial metrics, GST consistency, and promoter risk profiles.
- **🤖 AI Reasoning**: Natural language explanations for credit scores and risk flags.
- **📝 Automated CAM**: Generates professional Credit Appraisal Memos ready for credit committee review.
- **⚡ Negotiation Simulator**: Interactive tool to model interest rates and loan terms based on risk profiles.

---

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite.
- **Backend**: FastAPI (Python), Pydantic, Uvicorn.
- **Analysis Tools**: `pdfplumber`, `pytesseract`, `Pillow`.
- **Architecture**: REST API with Vite Dev Proxy.

---

## 📦 Installation & Setup

### Prerequisites
- Python 3.9+
- Node.js 18+
- Tesseract OCR engine installed on your system.

### 1. Backend Setup
```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Frontend Setup
```powershell
cd frontend
npm install
```

---

## 🚦 Running the Project

The easiest way to start both the backend and frontend simultaneously is using the provided PowerShell script:

```powershell
.\start.ps1
```

Alternatively, you can run them manually:

- **Backend**: `uvicorn main:app --reload` (inside `backend` folder with venv active)
- **Frontend**: `npm run dev` (inside `frontend` folder)

**Access the Platform:**
- **Frontend UI**: [http://localhost:5175](http://localhost:5175)
- **API Docs (Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 📂 Project Structure

```text
CredGenieAI/
├── backend/                # FastAPI Application
│   ├── utils/              # Scoring & Ingestion logic
│   ├── main.py             # API Routes
│   └── requirements.txt    # Python Dependencies
├── frontend/               # React Application
│   ├── src/
│   │   ├── components/     # UI & Dashboard Tabs
│   │   ├── lib/            # API Client & Mock Data
│   │   └── App.tsx         # Main entry point
│   └── vite.config.ts      # Proxy Configuration
└── start.ps1               # Automation script
```

---
*Created for the National AI/ML Hackathon - 2026*
