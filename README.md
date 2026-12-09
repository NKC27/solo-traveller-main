# Solo Traveller 🌍

![Status](https://img.shields.io/badge/Status-Live-success)

![Solo Traveller Homepage](https://raw.githubusercontent.com/NKC27/solo-traveller-main/main/public/images/homepage.png)

A full-stack travel community platform built with **Node.js, Express.js, Sequelize ORM and PostgreSQL**.

Solo Traveller allows users to create accounts, discover trips, share experiences and interact with a community of travellers.

![Node](https://img.shields.io/badge/Node.js-24-green)
![Express](https://img.shields.io/badge/Express.js-framework-black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-database-blue)
![Deployment](https://img.shields.io/badge/Deployed-Render-success)

🚀 **Live Demo**

[View Application](https://solo-traveller-main.onrender.com/)

📂 **GitHub Repository**

https://github.com/NKC27/solo-traveller-main

---

# Project Overview

Solo Traveller is a full-stack MVC web application designed to connect travellers through trip discovery, community posts and shared experiences.

The project demonstrates the development of a complete production-style application including:

- Backend API development
- Relational database architecture
- Authentication systems
- Session management
- MVC application structure
- Cloud deployment
- Production environment configuration

This project showcases my ability to:

✅ Design and structure full-stack applications
✅ Build secure authentication workflows
✅ Create relational database models
✅ Develop RESTful backend services
✅ Debug production deployment issues
✅ Configure cloud-hosted applications

---

# Screenshots

## Homepage

![Homepage](https://raw.githubusercontent.com/NKC27/solo-traveller-main/main/public/images/homepage.png)

## Create Trip

![Create Trip](https://raw.githubusercontent.com/NKC27/solo-traveller-main/main/public/images/create-trip.png)

## User Dashboard

![Dashboard](https://raw.githubusercontent.com/NKC27/solo-traveller-main/main/public/images/user-dashboard.png)

## Company Dashboard

![Company Dashboard](https://raw.githubusercontent.com/NKC27/solo-traveller-main/main/public/images/company-dashboard.png)

---

# Features

## Authentication

- User registration and login
- Password encryption using bcrypt
- Secure session-based authentication
- Protected user areas
- User profile management

## Travel Community

- Create and manage travel trips
- Share traveller posts
- Comment and interact with users
- Company accounts for travel providers
- Image upload functionality

---

# Technology Stack

## Frontend

- HTML5
- CSS3
- JavaScript
- Handlebars.js
- Bootstrap

## Backend

- Node.js
- Express.js
- Sequelize ORM
- PostgreSQL
- bcrypt
- Express Session
- Connect Session Sequelize

## Cloud & Deployment

- Render - Application hosting
- Supabase - Managed PostgreSQL database
- GitHub Actions - Scheduled keep-alive ping
- GitHub - Version control

---

# Application Architecture

The application follows the MVC (Model View Controller) pattern.

```
MVC Architecture

Models
 |
 |-- Sequelize ORM
 |-- Database relationships
 |-- Data validation


Controllers
 |
 |-- Business logic
 |-- API handling
 |-- Request processing


Views
 |
 |-- Handlebars templates
 |-- Dynamic user interfaces
```

```
                User
                 |
                 v
              Routes
                 |
                 v
            Controllers
                 |
        -----------------
        |               |
        v               v
     Models          Views
        |
        v
 Sequelize ORM
        |
        v
   PostgreSQL Database
```

---

# Database Design

The application uses a relational PostgreSQL database managed through Sequelize ORM.

Key concepts implemented:

- User models
- Trip relationships
- Post and comment relationships
- Session storage
- CRUD operations
- Database migrations and synchronisation

---

# Deployment Journey

The application was originally built for local development using MySQL.

To prepare the application for production deployment, several improvements were implemented:

### Environment Management

Database configuration was moved away from hardcoded values and into environment variables.

Implemented:

- Secure credential management
- Production database configuration
- Separate development and production environments

### Database Deployment

The local MySQL database was first migrated to Railway MySQL, then moved to managed PostgreSQL on Supabase. Because the data layer goes through Sequelize, the switch needed only a dialect change and SSL settings in `config/connection.js`.

Challenges solved:

- External database connectivity
- Sequelize configuration
- Railway networking issues
- Environment variable conflicts

### Cloud Deployment

The application was deployed using:

Frontend / Backend Hosting:

- Render

Database:

- Supabase PostgreSQL

Production deployment required debugging:

- Database connection failures
- Localhost references
- Private network restrictions
- Sequelize connection errors

---

# Developer Notes
This project involved migrating an application from local development to production deployment, resolving database connectivity issues between Render and the hosted database, moving from MySQL to PostgreSQL, configuring environment variables, and debugging Sequelize connection problems.

I revisited an existing full-stack application, analysed an unfamiliar codebase, resolved legacy configuration issues, migrated the application from local development to cloud deployment, configured external database connectivity, managed production environment variables, and deployed successfully using modern cloud infrastructure.

I designed and worked with a relational data model using Sequelize ORM (MySQL, later PostgreSQL), including authentication sessions and user-generated content.

---

# Local Installation

Clone repository:

```bash
git clone https://github.com/NKC27/solo-traveller-main.git
```

Install dependencies:

```bash
npm install
```

Create environment variables:

```env
DB_NAME=your_database
DB_USER=your_username
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=3306
```

Start application:

```bash
npm start
```

Application runs locally:

```
http://localhost:3001
```

---

# Key Engineering Challenges

## Migrating from Local Development to Production

The application was originally built using a local MySQL environment.

To deploy successfully, I needed to:

- Analyse existing database configuration
- Replace local-only settings with environment-based configuration
- Configure external database connectivity (Railway MySQL, then Supabase PostgreSQL)
- Debug Sequelize connection issues
- Manage production secrets securely

## Cloud Deployment Troubleshooting

During deployment, I diagnosed and resolved:

- Localhost database connection failures
- Railway private network restrictions
- Environment variable conflicts
- Sequelize connection configuration errors

This process strengthened my understanding of deploying full-stack applications beyond a local development environment.

---

# Future Improvements

Potential enhancements:

- Automated testing with Jest
- Improved UI/UX design
- Advanced trip search
- Maps integration
- Traveller messaging
- Notifications
- CI/CD pipeline

---

# Developer

## Nick Clarke

Full Stack Developer | Learning & Development Designer

GitHub:

https://github.com/NKC27

---

⭐ This project demonstrates the journey from local development to a fully deployed production application, including backend architecture, database design, authentication and cloud deployment.
