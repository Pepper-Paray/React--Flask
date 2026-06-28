# React + Flask Full Stack Demo

## 📌 Overview
This project is a small full‑stack application built with **React (frontend)** and **Flask (backend)**.  
It demonstrates how a React interface can:

- Fetch data from a Flask API  
- Send form data to Flask  
- Display the response returned by the backend  

This project is ideal for learning how frontend and backend systems communicate using JSON and HTTP requests.

---

## 📁 Project Structure

React--Flask/
React/        → React app (Vite)
Flask/           → Flask backend
README.md

---

## 🚀 Features

- React fetches a message from Flask (`/api/message`)
- React sends form data to Flask (`/api/submit`)
- Flask processes the data and returns a JSON response
- React displays the backend response in the UI

---

## 🖥️  (React)

### 📍 Location
/React

### ▶️ How to Run the Frontend

1. Open a terminal and navigate to the React folder:
cd React--Flask/React

2. Install dependencies:
npm install

3. Start the development server:
npm run dev

4. The app will run at:
http://localhost:5173

--

---

## 🐍 Backend (Flask)

### 📍 Location
/Flask

### ▶️ How to Run the Backend

1. Navigate to the backend folder:
cd Flask

2. Create and activate a virtual environment:

**macOS/Linux**
python -m venv venv
source venv/bin/activate

**Windows**
python -m venv venv
venv\Scripts\activate

3. Install dependencies:
pip install -r requirements.txt

4. Start the Flask server:
python app.py

5. The backend runs at:
http://127.0.0.1:5000 (127.0.0.1 in Bing)

## 🔧 API Endpoints

### **GET /api/message**
Returns a simple JSON message from Flask.

### **POST /api/submit**
Accepts JSON data from React and returns a personalized response.

---

## 🛠️ Development Process (My Steps)

1. Created a Flask backend with two routes:
- One GET route to send a message
- One POST route to receive form data

2. Enabled CORS so React can communicate with Flask.

3. Created a React app using Vite.

4. Built a simple UI:
- Display message fetched from Flask
- Form to submit a name
- Display Flask’s response

5. Connected React to Flask using `fetch()`.

6. Tested both sides to ensure communication works.

---

## 📄 Requirements File

The backend includes a `requirements.txt` that lists all Python dependencies.  
Generate it with:

pip freeze > requirements.txt

---

## ✔️ Summary

This project demonstrates a clean, simple full‑stack setup using React and Flask.  
It shows how to:

- Build a frontend UI  
- Build a backend API  
- Connect them together  
- Handle JSON requests and responses  

Frontend → sends request → Flask → returns JSON → React displays it


---

## 📬 Future Improvements

- Add a database (SQLite or PostgreSQL)
- Add user authentication
- Deploy frontend + backend to the cloud
- Add more API routes


---

# 🎉 README Complete!

If you want, I can also generate:

- A **professional GitHub description**  
- A **project banner**  
- A **step‑by‑step setup guide**  
- A **video‑style walkthrough script**  

Just tell me what you want next.