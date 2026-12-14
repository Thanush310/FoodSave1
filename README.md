# 🥗 FoodSave – Food Donation and Redistribution Platform
## 📌 Project Overview
FoodSave is a full-stack web application designed to reduce food wastage by connecting food donors with Non-Governmental Organizations (NGOs).
The platform allows donors to share surplus food, while NGOs can view available donations, receive notifications, and accept food donations for people in need.

## 🎯 Objectives
- Reduce food wastage.
- Connect food donors with NGOs.
- Encourage food redistribution.
- Make food donation management easier.
  
## 🚀 Features
- Donor and NGO registration and login.
- Role-based dashboards.
- Food donation submission.
- View available food donations.
- Automatic filtering of expired donations.
- NGO notifications for new donations.
- NGOs can accept food donations.
- Donors can track their donations.
- NGOs can view accepted donations.

## 💻 Technologies Used
### Frontend
- Angular
- HTML
- CSS
- TypeScript

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- REST APIs

### Database
- MySQL

### Development Tools
- Eclipse IDE
- MySQL Workbench
- Visual Studio Code
- Git and GitHub

## 📂 Project Structure
```text
FoodSave1/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── angular.json
│   └── package.json
│
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── mvnw
│
└── .gitignore
```

## ⚙️ Installation and Setup
### 1. Clone the Repository
```bash
git clone https://github.com/Thanush310/FoodSave1.git
```

### 2. Backend Setup
- Open the backend folder in Eclipse.
- Create a MySQL database named `foodsave_db`.
- Configure your database username and password in `application.properties`.
- Start the Spring Boot application.
Backend runs at:
`http://localhost:8080`

### 3. Frontend Setup
Open the frontend folder in the terminal.
Install dependencies:
```bash
npm install
```
Start Angular:
```bash
ng serve
```
Frontend runs at:
`http://localhost:4200`

## 🔐 Security
Database credentials should be stored locally and must not be uploaded to GitHub.

## 👨‍💻 Developer
**Thanush Marriboyina**
GitHub: https://github.com/Thanush310

## ❤️ Project Purpose
FoodSave aims to make food donation easier, reduce food waste, and help ensure surplus food reaches people who need it.
