# To-Do List Application

A full-stack **To-Do List application** built with **React** on the frontend and **Node.js/Express** with **MongoDB** on the backend. This app allows users to create, update, delete, and categorize tasks, with real-time countdowns, toast notifications, and search/filter/sort functionality. It also supports dark mode and mobile-optimized layouts.

---

## Table of Contents

- [Features](#features)
- [Demo](#demo)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Usage](#usage)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)
- [License](#license)

---

## Features

- **CRUD Operations**: Create, Read, Update, Delete tasks via RESTful API.
- **Search / Filter / Sort**: Quickly find tasks by title, completion status, or due date.
- **Task Categories**: Organize tasks (e.g., Work, Family, School).
- **Dark Mode**: Toggle between light and dark themes.
- **Countdown Timer**: Tasks show countdown until due.
- **Toast Notifications**: Real-time alerts for tasks due or completed.
- **Responsive Design**: Optimized for desktop and mobile devices.

---

## Demo

![Demo GIF or Screenshot](assets/task-app-demo.png)

---

## Project Structure

todo/
├── frontend/ # React frontend
│ ├── public/
│ ├── src/
│ │ ├── api/
│ │ ├── components/
│ │ ├── contexts/
│ │ └── App.jsx
│ ├── package.json
│ └── ...
├── backend/ # Node.js + Express backend
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── index.js
│ ├── package.json
│ └── ...
└── README.md # This file

---

## Technologies Used

- **Frontend:** React, Axios, CSS, HTML, JavaScript
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Tools & Libraries:** dotenv, nodemon, React Context API
- **Other:** Toast notifications, Dark mode, Responsive UI

---

## Getting Started

### Backend Setup

1. Navigate to the backend folder:

   ```bash
   cd todo/backend
   ```

2. Install dependencies:
   npm install

3. Create a .env file:
   PORT=3000
   MONGO_URI=your_mongodb_connection_string

4. Start the server:
   bash
   npm run dev

5. The backend API should now be running at http://localhost:3000.

### Frontend Setup

1. Navigate to the frontend folder:
   cd todo/frontend

2. Install dependencies:
   npm install

3. Create a .env file:
   VITE_API_BASE_URL=http://localhost:3000

4. tart the React development server:
   npm run dev

   5. Open http://localhost:5173 (or the port shown) in your browser.

Usage

Add Task: Fill in the title, description, due date/time, and category.

Edit Task: Click the "Edit" button on a task card.

Delete Task: Click the "Delete" button and confirm.

Mark Complete: Toggle the checkbox on a task card.

Search / Filter / Sort: Use the search bar and dropdowns to organize tasks.

Dark Mode: Toggle the theme using the dark mode button.

Notifications: Toast notifications alert you when tasks are due.

Screenshots
Task List View

Dark Mode

Toast Notifications

Future Enhancements

Drag-and-drop task reordering

Multi-user authentication and authorization

Recurring tasks

Offline support with local storage

Export tasks to CSV or PDF

License

This project is licensed under the MIT License. See the LICENSE
file for details.

Author: Sarah Eja
GitHub: https://github.com/EjaSarah
