# AI Chatbot

![AI Bot UI Preview](docs/chat-ui-preview.svg)

A simple AI chatbot with a FastAPI backend and a vanilla HTML/CSS/JavaScript frontend.

## Features

- Clean chat UI with user and bot message bubbles
- FastAPI endpoint for chat completion
- Groq integration using `llama-3.3-70b-versatile`
- CORS enabled for local frontend development

## Project Structure

```text
ai-chatbot/
├── backend/
│   └── main.py
├── frontend/
│   ├── index.html
│   └── script.js
└── README.md
```

## Prerequisites

- Python 3.10+
- A Groq API key

## Setup

1. Create and activate a virtual environment:

```bash
python3 -m venv venv
source venv/bin/activate
```

2. Install backend dependencies:

```bash
pip install fastapi "uvicorn[standard]" python-dotenv groq
```

3. Add your Groq key in `backend/.env`:

```env
GROQ_API_KEY=your_api_key_here
```

## Run

1. Start the backend:

```bash
cd backend
uvicorn main:app --reload
```

2. Serve the frontend in a new terminal:

```bash
cd frontend
python3 -m http.server 5500
```

3. Open:

```text
http://127.0.0.1:5500
```

## API

- `POST /chat`
- Request:

```json
{
  "message": "Hello"
}
```

- Response:

```json
{
  "reply": "Hi! How can I help you today?"
}
```
