# Microservices Login Verification System

## Overview

This project demonstrates a Microservices-Based Event-Driven Architecture using ReactJS, Node.js, MongoDB Atlas, Socket.IO, and Mailtrap.

The application authenticates users through dedicated microservices, sends verification emails, and provides real-time notifications using WebSockets.

---

# Architecture

```text
React Frontend
      │
      ▼

Auth Service (Port 5000)
      │
      ▼

User Service (Port 5001)
      │
      ▼

MongoDB Atlas

Auth Service
      │
      ▼

Notification Service (Port 5002)
      │
      ▼

Mailtrap Email Service

Auth Service
      │
 Socket.IO Events
      │
      ▼

React Frontend
```

---

# Microservices

## 1. User Service

Responsibilities:

* User validation
* Database interaction
* Credential verification
* MongoDB communication

Port:

```text
5001
```

---

## 2. Auth Service

Responsibilities:

* Authentication
* JWT Token Generation
* Service-to-Service Communication
* Socket.IO Event Emission

Port:

```text
5000
```

---

## 3. Notification Service

Responsibilities:

* Email automation
* Mailtrap integration
* Verification email generation

Port:

```text
5002
```

---

# Technologies Used

## Frontend

* ReactJS
* React Router DOM
* Axios
* Tailwind CSS
* Socket.IO Client

## Backend

* Node.js
* Express.js
* JWT Authentication
* Socket.IO
* Nodemailer

## Database

* MongoDB Atlas

## Email Service

* Mailtrap

---

# Project Workflow

## Step 1 - User Login

User enters:

```text
Username
Password
```

and clicks:

```text
Login
```

---

## Step 2 - Authentication

Frontend sends request to:

```http
POST /api/auth/login
```

Auth Service receives the request.

---

## Step 3 - User Validation

Auth Service calls User Service.

```text
Auth Service
      │
      ▼
User Service
```

User Service validates credentials against MongoDB Atlas.

---

## Step 4 - JWT Generation

After successful validation:

* JWT Token is generated
* User session is authenticated

---

## Step 5 - Email Notification

Auth Service triggers Notification Service.

```text
Auth Service
      │
      ▼
Notification Service
```

Notification Service sends a verification email using Mailtrap.

---

## Step 6 - Event Emission

Auth Service emits a Socket.IO event.

Example:

```javascript
io.emit("loginSuccess", {
  username: "adarsh",
  message: "User Login Successful"
});
```

---

## Step 7 - Real-Time Notification

Frontend listens for events.

Example:

```javascript
socket.on("loginSuccess", (data) => {
   console.log(data);
});
```

User receives an instant notification without refreshing the page.

---

## Step 8 - Verification Email

User receives an email containing a verification link.

Example:

```text
Verify Login
```

---

## Step 9 - Verification Screen

The link opens a verification page.

User enters:

```text
Username
Password
```

and clicks:

```text
Verify Login
```

---

## Step 10 - Success Scenario

If credentials are valid:

```text
✔ Login Verified Successfully

Microservices Project Completed Successfully
```

---

## Step 11 - Failure Scenario

If credentials are invalid:

```text
❌ Verification Failed

Invalid Username or Password
```

---

# Event-Driven Architecture

The system follows an event-driven approach.

Events include:

* loginSuccess
* emailSent
* verificationCompleted

The backend publishes events using Socket.IO and the frontend consumes them in real time.

Benefits:

* Loose coupling
* Real-time communication
* Better scalability
* Improved user experience

---

# API Endpoints

## User Service

### Validate User

```http
POST /api/users/validate-user
```

Request:

```json
{
  "username": "adarsh",
  "password": "1234"
}
```

---

## Auth Service

### Login

```http
POST /api/auth/login
```

Request:

```json
{
  "username": "adarsh",
  "password": "1234"
}
```

Response:

```json
{
  "success": true,
  "token": "jwt-token"
}
```

---

## Notification Service

### Send Email

```http
POST /api/notifications/send-login-email
```

Request:

```json
{
  "username": "adarsh",
  "email": "user@example.com"
}
```

---

# Running The Project

Start services in separate terminals.

## User Service

```bash
cd user-service
node server.js
```

## Auth Service

```bash
cd auth-service
node server.js
```

## Notification Service

```bash
cd notification-service
node server.js
```

## Frontend

```bash
cd frontend
npm run dev
```

Open:

```text
http://localhost:5173
```

---

# Key Features

* Microservices Architecture
* Event-Driven Design
* Service-to-Service Communication
* JWT Authentication
* MongoDB Atlas Integration
* Email Automation
* Socket.IO Real-Time Updates
* React Frontend
* Form Validation
* Success and Failure Workflows
* Verification-Based Login Flow

---

# Future Enhancements

* Password Hashing using bcrypt
* Refresh Tokens
* Role-Based Authorization
* Docker Containerization
* RabbitMQ Integration
* Kubernetes Deployment
* CI/CD Pipeline
* Distributed Logging and Monitoring

---

# Conclusion

This project demonstrates a complete microservices-based authentication system with real-time event handling, email automation, and verification workflows. It showcases modern backend architecture principles including service separation, event-driven communication, and scalable design patterns.
