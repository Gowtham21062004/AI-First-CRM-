# AI First CRM – Healthcare Professional Interaction Management

## Overview

AI First CRM is an AI-powered Healthcare CRM application that helps Medical Representatives log and manage Healthcare Professional (HCP) interactions.

The application uses Groq LLM and LangGraph to extract structured information from natural language conversations, automatically fills the interaction form, stores records in PostgreSQL, and displays interaction history.

---

## Features

- AI-powered interaction logging
- Automatic extraction of interaction details
- Structured interaction form
- Save interactions to PostgreSQL
- View interaction history
- React + Redux frontend
- FastAPI backend
- Groq LLM integration
- LangGraph workflow

---

## Tech Stack

### Frontend

- React.js
- Redux Toolkit
- React Router
- Axios
- Tailwind CSS

### Backend

- FastAPI
- SQLAlchemy
- PostgreSQL
- LangGraph
- Groq API
- Pydantic

---

## Project Structure

```
chatbot/
│
├── backend/
│   ├── app/
│   ├── requirements.txt
│   └── ...
│
├── src/
├── public/
├── package.json
├── README.md
└── .gitignore
```

---

## Frontend Setup

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

Frontend runs at:

```
http://localhost:3000
```

---

## Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment (Windows):

```bash
venv\Scripts\activate
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the `backend` folder:

```env
GROQ_API_KEY=YOUR_GROQ_API_KEY
DATABASE_URL=YOUR_DATABASE_URL
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

Swagger API documentation:

```
http://127.0.0.1:8000/docs
```

---

## Application Workflow

```
User
   ↓
AI Chat Assistant
   ↓
Groq LLM
   ↓
LangGraph
   ↓
Extract Interaction Details
   ↓
Auto Fill Interaction Form
   ↓
Save to PostgreSQL
   ↓
View Interaction History
```

---

## API Endpoints

### Extract Interaction

```
POST /interaction/chat
```

### Save Interaction

```
POST /interaction/save
```

### View Interaction History

```
GET /interaction/history
```

---

