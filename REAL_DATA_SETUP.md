# Real-Time Data Setup Guide

## Overview
This guide explains how to set up real-time data with MongoDB and the backend API.

## Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas account)
- npm

## Setup Steps

### 1. MongoDB Setup

#### Option A: Local MongoDB
```bash
# Install MongoDB Community Edition
# Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/

# Start MongoDB service
mongod
```

#### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/placemate`

### 2. Backend Configuration

#### 2a. Update `.env` file
Edit `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/placemate
# OR for Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/placemate
JWT_SECRET=your_jwt_secret_key_change_this
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
NODE_ENV=development
```

#### 2b. Seed Initial Data
```bash
cd backend
npm install
npm run seed
```

This will create:
- 50 internships
- 20 hackathons  
- 50 courses
Total: 120 opportunities

### 3. Frontend Configuration

#### 3a. Update `.env.local` file
Edit `frontend/.env.local`:
```
VITE_API_URL=http://localhost:5000/api
```

#### 3b. Install dependencies
```bash
cd frontend
npm install
```

### 4. Running the Application

#### Terminal 1: Backend Server
```bash
cd backend
npm run dev
# Output: Server running on port 5000
```

#### Terminal 2: Frontend Dev Server
```bash
cd frontend
npm run dev
# Output: Local: http://localhost:5173
```

## API Endpoints

### Opportunities
- `GET /api/opportunities` - Get all opportunities
- `GET /api/opportunities/type/internship` - Get internships
- `GET /api/opportunities/type/hackathon` - Get hackathons
- `GET /api/opportunities/type/course` - Get courses
- `GET /api/opportunities/trending/list` - Get trending
- `GET /api/opportunities/:id` - Get single opportunity
- `POST /api/opportunities/add` - Add new opportunity

### Query Parameters
```
limit=50        # Items per page (default: 50)
page=1          # Page number (default: 1)
search=keyword  # Search in title/company/description
type=internship # Filter by type
```

### Example Requests
```bash
# Get 50 internships on page 1
http://localhost:5000/api/opportunities/type/internship?limit=50&page=1

# Search for "Python" course
http://localhost:5000/api/opportunities/type/course?search=Python

# Get trending opportunities
http://localhost:5000/api/opportunities/trending/list
```

## Frontend Pages Updated

### Internships Page
- Fetches real data from API
- Shows loading state
- Error handling
- Client-side filtering by location, remote, company
- Search functionality via API

### How to update Hackathons and Courses pages
Use the same pattern as Internships page:

```javascript
import { opportunitiesAPI } from "../utils/api";
import { useEffect, useState } from "react";

// Fetch data
useEffect(() => {
  const fetch = async () => {
    const response = await opportunitiesAPI.getByType("hackathon", 50, 1);
    setData(response.data.opportunities);
  };
  fetch();
}, []);
```

## Real-Time Updates

The system updates in real-time when:
1. New opportunities are added via API
2. Frontend refreshes data on page load
3. Search queries are performed
4. Filters are applied

To add new opportunities via API:
```bash
POST /api/opportunities/add
{
  "title": "New Opportunity",
  "company": "Company Name",
  "type": "internship|hackathon|course",
  "location": "Location",
  "duration": "Duration",
  "description": "Description",
  "requirements": ["Skill1", "Skill2"],
  "deadline": "2025-12-31",
  "salary": "Amount",
  "remote": true,
  "image": "URL"
}
```

## Troubleshooting

### MongoDB Connection Error
- Check MongoDB is running: `mongod` or Atlas connection
- Verify MONGODB_URI in `.env`
- Check firewall/network access

### API 404 Errors
- Verify backend is running on port 5000
- Check VITE_API_URL in `frontend/.env.local`
- Check network tab in browser DevTools

### Data Not Loading
- Run seed script: `npm run seed` in backend
- Check browser console for errors
- Verify MongoDB has data: use MongoDB Compass

## Next Steps
1. Update Hackathons.jsx page (same pattern as Internships)
2. Update Courses.jsx page (same pattern as Internships)
3. Add admin panel to manage opportunities
4. Implement user authentication
5. Add email notifications
