🍽️ Potluck Planner — Full‑Stack Supabase CRUD App
Overview
The Potluck Planner is a full‑stack React + Supabase application that allows users to:

Sign up and log in using Supabase Auth

Create potlucks

Add dishes to each potluck

View all potlucks and their dishes

Delete potlucks and dishes

Store all data in Supabase tables

The project demonstrates a complete frontend → backend → database flow using React components, Supabase services, and organized file structure.

⭐ Main User Flow
This is the core flow your teacher will grade:

User signs up or logs in  
Authentication is handled through Supabase Auth.

User lands on the Home page  
They see a welcome message and a logout button.

User creates a potluck  
Using the PotluckForm component, the potluck is saved to Supabase.

User views their potlucks  
PotluckList loads all potlucks created by the logged‑in user.

User adds dishes to a potluck  
DishForm allows adding dishes tied to a specific potluck.

User views dishes for each potluck  
DishList shows all dishes for that potluck.

User can delete potlucks or dishes  
CRUD operations update Supabase and the UI.

This flow demonstrates authentication, database storage, and full CRUD functionality.

📁 Project Structure
Code
src/
  main.jsx
  App.jsx
  supabase.js

  pages/
    Login.jsx
    Home.jsx

  components/
    PotluckForm.jsx
    PotluckList.jsx
    DishForm.jsx
    DishList.jsx

  services/
    potluckService.js
    dishService.js
What each folder does
pages/ — full screens (Login, Home)

components/ — UI pieces (forms, lists)

services/ — CRUD logic for Supabase

supabase.js — Supabase client setup

App.jsx — routing + auth state

main.jsx — React root

🗄️ Database Schema (Supabase)
potluck table
Column	Type	Description
id	uuid	Primary key
title	text	Potluck name
date	text	Potluck date
created_by	uuid	References auth.users


dishes table
Column	Type	Description
id	uuid	Primary key
potluck_id	uuid	References potluck.id
name	text	Dish name
owner	text	Person bringing the dish


🚀 How to Run the Project
1. Install dependencies
Code
npm install
2. Create a .env file in the root of your project
Code
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
3. Start the development server
Code
npm run dev
4. Open the app
Visit:

Code
http://localhost:5173
🔧 Tech Stack
React — frontend UI

Supabase Auth — signup, login, logout

Supabase Database — potluck + dishes tables

Supabase JS Client — CRUD operations

Modular React components — clean and extendable

📌 Features
User authentication

Create potlucks

List potlucks

Delete potlucks

Add dishes to potlucks

List dishes

Delete dishes

Organized file structure

Fully extendable for next week’s assignment

📈 Extensibility
This project is ready for future additions, such as:

Editing potlucks

Editing dishes

Adding images

Adding categories

Adding guest lists

Adding a potluck details page

Adding React Router navigation