DROP DATABASE IF EXISTS skilltrack;

CREATE DATABASE skilltrack;

USE skilltrack;


-- =========================
-- USERS
-- =========================

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    education VARCHAR(100),
    target_role VARCHAR(100)
);


-- =========================
-- USER SKILLS
-- =========================

CREATE TABLE skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    skill_name VARCHAR(100) NOT NULL,
    skill_level VARCHAR(50) NOT NULL,

    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);


-- =========================
-- JOB APPLICATIONS
-- =========================

CREATE TABLE jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    company VARCHAR(100) NOT NULL,
    role VARCHAR(100) NOT NULL,
    applied_date DATE NOT NULL,
    status VARCHAR(50) NOT NULL,
    interview_date DATE,
    salary VARCHAR(50),
    job_link VARCHAR(255),

    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);


-- =========================
-- ROADMAP
-- =========================

CREATE TABLE roadmap (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    week_number INT NOT NULL,
    topic VARCHAR(150) NOT NULL,
    status VARCHAR(50) DEFAULT 'Upcoming',

    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);


-- =========================
-- ROLE SKILLS
-- =========================

CREATE TABLE role_skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(100) NOT NULL,
    skill_name VARCHAR(100) NOT NULL,
    required_level VARCHAR(50) NOT NULL
);


-- =========================
-- FRONTEND DEVELOPER
-- =========================

INSERT INTO role_skills
(role_name, skill_name, required_level)
VALUES
('Frontend Developer', 'HTML', 'Advanced'),
('Frontend Developer', 'CSS', 'Advanced'),
('Frontend Developer', 'JavaScript', 'Advanced'),
('Frontend Developer', 'React.js', 'Intermediate'),
('Frontend Developer', 'Git', 'Intermediate'),
('Frontend Developer', 'REST API', 'Intermediate');


-- =========================
-- PYTHON DEVELOPER
-- =========================

INSERT INTO role_skills
(role_name, skill_name, required_level)
VALUES
('Python Developer', 'Python', 'Advanced'),
('Python Developer', 'SQL', 'Intermediate'),
('Python Developer', 'REST API', 'Intermediate'),
('Python Developer', 'Git', 'Intermediate'),
('Python Developer', 'OOP', 'Intermediate');


-- =========================
-- FULL STACK DEVELOPER
-- =========================

INSERT INTO role_skills
(role_name, skill_name, required_level)
VALUES
('Full Stack Developer', 'HTML', 'Advanced'),
('Full Stack Developer', 'CSS', 'Advanced'),
('Full Stack Developer', 'JavaScript', 'Advanced'),
('Full Stack Developer', 'React.js', 'Intermediate'),
('Full Stack Developer', 'Python', 'Intermediate'),
('Full Stack Developer', 'SQL', 'Intermediate'),
('Full Stack Developer', 'REST API', 'Intermediate'),
('Full Stack Developer', 'Git', 'Intermediate');


-- =========================
-- DATA ANALYST
-- =========================

INSERT INTO role_skills
(role_name, skill_name, required_level)
VALUES
('Data Analyst', 'Python', 'Intermediate'),
('Data Analyst', 'SQL', 'Advanced'),
('Data Analyst', 'Excel', 'Intermediate'),
('Data Analyst', 'Data Analysis', 'Intermediate'),
('Data Analyst', 'Statistics', 'Intermediate');


-- =========================
-- AI DEVELOPER
-- =========================

INSERT INTO role_skills
(role_name, skill_name, required_level)
VALUES
('AI Developer', 'Python', 'Advanced'),
('AI Developer', 'SQL', 'Intermediate'),
('AI Developer', 'Machine Learning', 'Intermediate'),
('AI Developer', 'REST API', 'Intermediate'),
('AI Developer', 'Git', 'Intermediate');