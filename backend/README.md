# Backend - PlaceMate

Node.js + Express backend API for PlaceMate.

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn
- MongoDB (local or Atlas)

### Installation
```bash
npm install
```

### Environment Setup
Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### Development
```bash
npm run dev
```

### Project Structure
- `models/` - Mongoose schemas and models
  - `User.js` - User model
  - `Event.js` - Event model
  - `Opportunity.js` - Opportunity model
  - `Notification.js` - Notification model
- `routes/` - API route handlers
  - `auth.js` - Authentication routes
  - `opportunities.js` - Opportunity routes
  - `email.js` - Email routes
- `utils/` - Utility functions
  - `emailService.js` - Email service
  - `notificationScheduler.js` - Notification scheduler
- `index.js` - Server entry point

## Technologies
- Express.js
- MongoDB/Mongoose
- JWT Authentication
- Nodemailer
- CORS
- bcryptjs
