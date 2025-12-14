# 🤖 Simple Gemini AI Chatbot

A lightweight web-based chatbot built to demonstrate how to integrate Large Language Model (LLM) APIs into a full-stack application. This project connects a custom HTML/JS frontend to Google's **Gemini API** using a Python Flask backend.

## 🎯 Project Goal
This project was developed to learn the fundamentals of:
* **Securely managing API keys** using environment variables (`.env`).
* Building a bridge between a frontend UI and an AI model.
* fetching available AI models dynamically using Python.

## 🛠️ Tech Stack
* **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
* **Backend:** Python (Flask)
* **AI Model:** Google Gemini (via `google-generativeai`)
* **Security:** `python-dotenv` for environment variable management

## 📂 Project Structure
```text
gemini_website/
│
├── .env                  # (Create this) Stores your API Key securely
├── list.py               # Script to check which AI models you can use
├── app.py                # Flask server & API handling logic
├── templates/
│   └── index.html        # Chat interface structure
└── static/
    ├── style.css         # Styling for the chat UI
    └── script.js         # Handles user input & backend communication
```

## 🚀 Setup & Installation
#### 1. Prerequisites
```
Python 3.x installed on your system.
A Google Gemini API Key (Get it from Google AI Studio).
```
#### 2. Install Dependencies
- Open your terminal and install the required libraries, including python-dotenv for security:
```
pip install flask google-generativeai python-dotenv
```
#### 3. Configure Security (.env)
- Create a file named .env in your project folder and add your API key there. This prevents your key from being hardcoded in your script.
- File: .env
```
GEMINI_API_KEY=AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```
#### 4. Check Available Models (Optional)
- To see which Gemini models your API key has access to (e.g., gemini-pro, gemini-1.5-flash), run the helper script:
```
python list.py
```
- Use one of the model names listed in the output inside your app.py file.

#### 5. Run the Application
- Start the Flask server:
```
python app.py
```
#### 6. Access the Chatbot
- Open your web browser and navigate to:
```
[http://127.0.0.1:5000](http://127.0.0.1:5000)
```

## 🔮 Future Improvements
- Add "Streaming" responses (text appears character-by-character).
- Add Markdown support to render code blocks and lists nicely in the chat.
- Implement chat history memory so the AI remembers previous context.

-------------------------------------------------------------------------------------------
Created by Anuraj-A as a learning initiative for AI integration.
