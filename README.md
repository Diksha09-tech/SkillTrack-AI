# 🚀 SkillTrack AI – Smart Career & Skill Gap Analyzer

SkillTrack AI is a full-stack career development web application designed to help students and freshers understand their career readiness, identify skill gaps, create learning roadmaps, and track job applications.

The application compares a user's current skills with the skills required for a selected job role and provides actionable insights to improve their career readiness.

---

## 🎯 Project Overview

Choosing the right career path can be difficult for students and freshers. SkillTrack AI provides a centralized platform where users can:

* Create and manage their career profile
* Add their technical skills and proficiency levels
* Select a target job role
* Analyze skill gaps
* View career readiness
* Generate a personalized learning roadmap
* Track job applications
* Monitor interviews and selected applications
* View career statistics through a dashboard

---

## ✨ Key Features

### 👤 User Authentication

* User registration
* User login
* User profile management
* Education and target role information

### 🧠 Skill Management

* Add technical skills
* Select skill proficiency level
* View existing skills
* Delete skills

### 📊 Skill Gap Analyzer

Compares the user's current skills with the required skills for a selected role.

Skill levels supported:

* Beginner
* Intermediate
* Advanced

The system identifies each skill as:

* ✅ Ready
* ⚠️ Improve
* ❌ Missing

It also calculates an overall career readiness percentage.

### 🗺️ Personalized Roadmap

Based on missing skills, SkillTrack AI creates a learning roadmap with weekly topics.

Example:

```text
Week 1 → JavaScript
Week 2 → React.js
Week 3 → REST API
Week 4 → SQL
```

### 💼 Job Application Tracker

Users can record and manage job applications including:

* Company
* Job role
* Applied date
* Application status
* Interview date
* Salary
* Job link

Application statuses can include:

```text
Applied
Shortlisted
Interview
Selected
Rejected
```

### 📈 Dashboard

The dashboard provides an overview of:

* Total skills
* Job applications
* Interviews
* Selected applications
* Career readiness

---

## 🛠️ Technologies Used

### Frontend

* React.js
* JavaScript
* HTML5
* CSS3
* Vite

### Backend

* Python
* Flask
* REST API
* Flask-CORS

### Database

* MySQL / MariaDB

### Development Tools

* Git
* GitHub
* VS Code
* XAMPP

---

## 📂 Project Structure

```text
SkillTrack-AI/
│
├── backened/
│   ├── app.py
│   ├── database.py
│   ├── requirements.txt
│   └── routes/
│       ├── jobs.py
│       ├── skills.py
│       └── users.py
│
├── database/
│   └── skilltrack.sql
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── JobTracker.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Roadmap.jsx
│   │   │   ├── SkillAnalysis.jsx
│   │   │   └── SkillGap.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── .gitignore
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Diksha09-tech/SkillTrack-AI.git
cd SkillTrack-AI
```

---

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backened
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

---

### 3. Database Setup

Start **MySQL/MariaDB using XAMPP**.

Create the database:

```sql
CREATE DATABASE skilltrack;
```

Select the database:

```sql
USE skilltrack;
```

Import the SQL file:

```text
database/skilltrack.sql
```

Make sure the database configuration in `database.py` matches your local MySQL configuration.

---

### 4. Start the Backend

From the `backened` directory:

```bash
python app.py
```

The backend runs on:

```text
http://127.0.0.1:5000
```

---

### 5. Frontend Setup

Open another terminal and navigate to:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will normally run on:

```text
http://localhost:5173
```

---

## 🔄 Application Flow

```text
User Registration
       ↓
User Login
       ↓
Create Career Profile
       ↓
Add Skills
       ↓
Select Target Role
       ↓
Skill Gap Analysis
       ↓
Career Readiness Score
       ↓
Personalized Learning Roadmap
       ↓
Track Job Applications
       ↓
Monitor Career Progress
```

---

## 🧩 Database Design

The application uses MySQL/MariaDB to manage career-related data.

Main tables include:

```text
users
skills
role_skills
jobs
```

### users

Stores user account and career profile information.

### skills

Stores the user's technical skills and proficiency levels.

### role_skills

Stores the skills required for different job roles.

### jobs

Stores job application and interview information.

---

## 📊 Skill Gap Example

For a **Frontend Developer** role:

| Skill      | Required Level | User Level   | Status     |
| ---------- | -------------- | ------------ | ---------- |
| HTML       | Advanced       | Advanced     | ✅ Ready    |
| CSS        | Advanced       | Intermediate | ⚠️ Improve |
| JavaScript | Advanced       | Intermediate | ⚠️ Improve |
| React.js   | Intermediate   | Beginner     | ❌ Missing  |
| Git        | Intermediate   | Intermediate | ✅ Ready    |

The system uses these results to calculate the user's overall readiness and generate a learning roadmap.

---

## 🔮 Future Improvements

Planned improvements include:

* AI-powered career recommendations
* AI-generated interview questions
* Resume builder
* Project recommendations based on skill gaps
* Job recommendation system
* Progress tracking
* Skill improvement charts
* Online learning resource recommendations
* Deployment with a live demo

---

## 👩‍💻 Developer

**Diksha Bagawe**

BCA Graduate | Full Stack Python Developer

### Technical Skills

`HTML` `CSS` `JavaScript` `React.js` `Python` `SQL` `MySQL` `Flask` `Git` `GitHub`

---

## ⭐ Project

If you find this project useful or interesting, consider giving the repository a ⭐.

**GitHub Repository:**
https://github.com/Diksha09-tech/SkillTrack-AI
