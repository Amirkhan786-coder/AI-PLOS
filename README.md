# 🚀 AI-PLOS — Personal Learning & Productivity Operating System

AI-PLOS is a modern **Personal Learning & Productivity Operating System** built with React and Vite. It helps students and developers track their learning progress, manage daily technical tasks, monitor productivity analytics, maintain learning streaks, and organize their personal development journey from one dashboard.

🔗 **Live Demo:** https://ai-plos.vercel.app
🔗 **GitHub:** https://github.com/Amirkhan786-coder/AI-PLOS

---

## ✨ Features

### 🔐 Authentication

* Secure login interface
* Username-based access
* Protected dashboard experience
* Logout functionality
* Login persistence using browser storage

**Demo Credentials**

```text
Username: admin
Password: admin@123
```

> For demonstration purposes only. This project currently uses client-side authentication and is not intended for production-grade security.

---

### 🏠 Dashboard

The main dashboard provides a quick overview of your learning journey.

It displays:

* 📚 Learning Progress
* 📝 Total Tasks
* ✅ Completed Tasks
* 🔥 Daily Streak
* 💻 Projects
* 🧠 Skills
* ⚡ Recent Activities

---

### 📚 Learning Progress

Track your overall learning progress through an interactive progress system.

Features:

* Learning percentage tracking
* Progress bar
* Start Learning action
* Automatic progress updates
* Learning activity tracking
* Persistent progress using LocalStorage

---

### 📝 Task Management

AI-PLOS includes a complete task management system for technical learning.

You can:

* Create new learning tasks
* Set task priority
* Mark tasks as completed
* Mark completed tasks as pending
* Delete tasks
* Search tasks
* Filter tasks
* Sort tasks

#### Priority Levels

```text
🔴 High
🟡 Medium
🟢 Low
```

#### Task Filters

```text
All
Pending
Completed
High
Medium
Low
```

#### Sorting Options

```text
Newest
Oldest
High Priority
Medium Priority
Low Priority
A-Z
```

---

### 📊 Analytics

The Analytics section provides a visual overview of your productivity.

It tracks:

* 📚 Learning Progress
* ✅ Task Completion Percentage
* 💻 Projects
* 🧠 Skills
* 🔥 Daily Streak

Progress indicators automatically update when dashboard data changes.

---

### 💻 Project Tracking

Track the number of projects you have worked on.

Features:

* Add projects
* Project count tracking
* Analytics integration
* Persistent project data

---

### 🧠 Skill Tracking

Track your technical skill development.

Features:

* Add skills
* Skill count tracking
* Analytics integration
* Persistent skill data

---

### 🔥 Daily Streak

Build consistency by maintaining your learning streak.

The system tracks:

* Current streak
* Learning sessions
* Streak analytics
* Activity history

---

### ⚡ Recent Activity

AI-PLOS automatically records important actions.

Examples:

```text
📚 Started a learning session
📝 Added a task
✅ Completed a task
↩️ Marked a task as pending
🗑️ Deleted a task
💻 Added a new project
🧠 Added a new skill
```

The latest activities are displayed in the dashboard.

---

### 🔍 Smart Navigation & Search

The header includes a section search system.

You can quickly search for:

```text
Dashboard
Learning
Tasks
Analytics
Projects
Skills
Developer
```

Press **Enter** to navigate directly to the first matching section.

---

### 🌙 Dark / Light Mode

AI-PLOS supports both:

* ☀️ Light Mode
* 🌙 Dark Mode

Theme preference is saved using LocalStorage, so your selected theme remains after refreshing the page.

---

### 🔔 Notifications

The dashboard includes a notification interface for displaying:

* Learning updates
* Task progress
* Productivity reminders
* Growth notifications

---

### 👤 Developer Profile

The profile dropdown provides quick access to:

* Developer Profile
* GitHub
* LinkedIn

---

### 💾 LocalStorage Persistence

AI-PLOS uses browser LocalStorage to preserve important user data.

Stored information includes:

```text
Login state
Dark mode preference
Learning progress
Daily streak
Projects
Skills
Tasks
Recent activities
```

This allows the dashboard to maintain its state after refreshing the browser.

---

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript
* HTML5
* CSS3

### Build Tool

* Vite

### Data Persistence

* Browser LocalStorage

### Version Control

* Git
* GitHub

### Deployment

* Vercel

---

## 📁 Project Structure

```text
AI-PLOS/
│
├── client/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   └── Sidebar.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Amirkhan786-coder/AI-PLOS.git
```

### 2. Open the project

```bash
cd AI-PLOS/client
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will run on a local development URL such as:

```text
http://localhost:5173
```

---

## 🏗️ Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 🚀 Deployment

AI-PLOS is deployed using **Vercel**.

Deployment workflow:

```text
Local Development
       ↓
     Git
       ↓
    GitHub
       ↓
    Vercel
       ↓
  Live Website
```

---

## 🧪 Quality Assurance

The project has been manually tested for major functionality.

### QA Checklist

* [x] Login system
* [x] Logout system
* [x] Dashboard
* [x] Learning progress
* [x] Task creation
* [x] Task completion
* [x] Task deletion
* [x] Task search
* [x] Task filtering
* [x] Task sorting
* [x] Analytics
* [x] Project tracking
* [x] Skill tracking
* [x] Daily streak
* [x] Recent activity
* [x] Dark mode
* [x] Light mode
* [x] Header navigation
* [x] Profile dropdown
* [x] Notifications
* [x] LocalStorage persistence
* [x] Production build
* [x] Browser console check
* [x] Vercel deployment

---

## 🎯 Project Goals

AI-PLOS was created to solve a simple problem:

> **Learning consistently is easier when progress is visible and organized.**

The goal is to provide a centralized system where students and developers can manage their:

```text
Learning
   +
Tasks
   +
Projects
   +
Skills
   +
Productivity
   +
Consistency
```

---

## 🔮 Future Improvements

Planned improvements include:

* 🔐 Backend authentication
* 🗄️ Database integration
* 👥 Multiple user accounts
* 📈 Advanced analytics
* 📊 Learning charts
* 📅 Calendar integration
* 🎯 Daily goals
* ⏰ Task reminders
* 🏆 Achievement/badge system
* ☁️ Cloud data synchronization
* 📱 Improved mobile experience
* 🤖 AI-powered learning recommendations
* 🤖 AI task planning
* 📚 Personalized learning roadmap

---

## 👨‍💻 Developer

### Md Amir Khan

**B.Tech — Computer Science & Engineering**

**Shobhit Deemed to be University**

Interested in:

* Artificial Intelligence
* Machine Learning
* Generative AI
* RAG Systems
* Software Development
* Web Development
* Problem Solving

### Technical Skills

```text
C
C++
Java
Python
SQL
HTML
CSS
Git
GitHub
React
```

---

## 🌐 Connect

🐙 **GitHub:**
https://github.com/Amirkhan786-coder

💼 **LinkedIn:**
https://www.linkedin.com/in/md-amir-khan-91amir35khan/

---

## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.

---

## 📜 License

This project is created for educational, portfolio, and personal development purposes.

---

# 🚀 AI-PLOS

**Learn. Build. Track. Improve. Repeat.**

> *Small progress every day leads to extraordinary growth.*
