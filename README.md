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


---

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


---

## ✔️ Summary

This project demonstrates a clean, simple full‑stack setup using React and Flask.  
It shows how to:

- Build a frontend UI  
- Build a backend API  
- Connect them together  
- Handle JSON requests and responses  


