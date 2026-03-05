# Candidate Profile System

A full-stack application for managing candidate profiles with payment integration and admin dashboard.

## Tech Stack

### Frontend
- React.js
- Redux (State Management)
- Razorpay (Payment Gateway)

### Backend
- Java Spring Boot
- Spring Security + JWT
- MySQL/PostgreSQL
- Gmail SMTP (Email Service)
- Google OAuth 2.0

## Features

### User Features
- Sign Up / Sign In (Email & Password)
- Google Sign In
- Email verification on successful login
- Forgot Password with OTP verification
- Profile creation and management
- Download profile as PDF (after payment)
- Razorpay payment integration

### Admin Features
- View all candidate profiles
- Real-time notifications for new registrations
- CRUD operations on candidate profiles
- View and download candidate PDFs
- Revenue tracking and analytics
- Payment history
- User list management

## Project Structure

```
candidate-profile-system/
├── backend/          # Spring Boot application
├── frontend/         # React application
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16+)
- Java JDK (v17+)
- Maven
- MySQL/PostgreSQL
- Git

### Setup Instructions

#### Backend Setup
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Branch Strategy

- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - Feature branches
- `bugfix/*` - Bug fix branches

## Team Collaboration

1. Clone the repository
2. Create your branch from `develop`
3. Make your changes
4. Push your branch
5. Create a Pull Request to `develop`

## Environment Variables

### Backend (.env or application.properties)
- Database credentials
- JWT secret
- Google OAuth credentials
- Gmail SMTP credentials
- Razorpay API keys

### Frontend (.env)
- React App API URL
- Google Client ID
- Razorpay Key ID

## Contributors

- Team Leader: [Your Name]
- Team Members: [Add names]

## License

Private Project
