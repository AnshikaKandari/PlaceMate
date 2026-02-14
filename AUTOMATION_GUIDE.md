# PlaceMate - Complete Automation & Notification System

## 🎯 Core Features

### 1. **Automatic Job Posting Notifications**
   - When a new job is posted, ALL users automatically receive:
     - ✅ In-app notification
     - ✅ Gmail notification with beautiful HTML email
     - ✅ Real-time notification badge in UI

### 2. **Automatic Event Creation**
   - Calendar event created for EVERY user
   - Application deadline set automatically
   - 3-day automatic reminder set
   - Track event status (pending/completed/cancelled)

### 3. **Deadline Reminder Emails**
   - Automatically sent when deadline is within 3 days
   - Runs every hour to check for upcoming deadlines
   - Beautiful formatted email with opportunity details
   - Direct link to apply in the email

### 4. **Event Reminder Emails**
   - Sent 24 hours before event date
   - Notifies about upcoming events you have in calendar
   - Runs automatically every hour
   - Includes event details and company information

## 📁 New Files Created

### Backend Models:
- `backend/models/Opportunity.js` - Opportunity schema with email tracking
- `backend/models/Notification.js` - Notification schema
- `backend/models/Event.js` - Calendar event schema

### Backend Routes:
- `backend/routes/opportunities.js` - API for opportunities, notifications, and events

### Backend Services:
- `backend/utils/emailService.js` - Email sending & HTML templates
- `backend/utils/notificationScheduler.js` - Automatic reminder scheduler

### Frontend Components:
- `src/components/NotificationCenter.jsx` - Notification and Event display

## 🔌 API Endpoints

### Post New Opportunity (Triggers Automation)
```
POST /api/opportunities/add
Body: {
  title, company, type, location, duration, 
  description, requirements[], deadline, salary, remote, image
}
Response: { message, opportunity, notificationsSent, eventsCreated }
```

### Get User Notifications
```
GET /api/opportunities/notifications/:userId
Response: [{ title, message, type, read, createdAt, link }, ...]
```

### Mark Notification as Read
```
PUT /api/opportunities/notifications/:notificationId/read
Response: { notification with read: true }
```

### Get User Events
```
GET /api/opportunities/events/:userId
Response: [{ title, company, eventDate, eventTime, status }, ...]
```

### Create Event
```
POST /api/opportunities/events
Body: { userId, opportunityId, eventDate }
Response: { event object }
```

### Update Event Status
```
PUT /api/opportunities/events/:eventId
Body: { status: "pending" | "completed" | "cancelled" }
```

### Delete Event
```
DELETE /api/opportunities/events/:eventId
```

## 🚀 How to Use

### 1. **Posting a New Job Opportunity (Admin/Server Side)**
```javascript
// Example: Add new opportunity and send notifications
const newOpportunity = {
  title: "Senior Developer",
  company: "Google",
  type: "job",
  location: "Mountain View, CA",
  duration: "Full-time",
  description: "Build amazing products...",
  requirements: ["JavaScript", "React", "Node.js"],
  deadline: "2025-12-31",
  salary: "$200,000-$250,000/year",
  remote: true,
  image: "https://..."
};

// POST to /api/opportunities/add
// ✅ All users get notified
// ✅ Calendar events created for all users
```

### 2. **User Receives Notification**
- Opens app and sees bell icon with red badge showing unread count
- Clicks bell to see notification details
- Notification shows: "New job: Senior Developer at Google. Check it out now!"
- Click to mark as read

### 3. **User Sees Calendar Event**
- Clicks calendar icon in navbar
- Sees upcoming deadlines and events
- Event shows reminder set 3 days before deadline
- Can mark event as completed or cancelled

## 🔄 Automation Workflow

```
New Opportunity Posted
        ↓
[Database] Save Opportunity
        ↓
[Notifications] Create notification for ALL users
        ↓
[Events] Create calendar event for ALL users
        ↓
[Reminder] Set 3-day reminder before deadline
        ↓
User Opens App → Sees Notification Badge
User Clicks Bell → Views New Opportunities
User Clicks Calendar → Sees Deadlines & Reminders
```

## 💡 Key Features

✅ **Real-time Notifications**
- Bell icon with unread count
- Auto-refresh every 30 seconds
- Click to view details

✅ **Automatic Calendar Events**
- Events created automatically for every opportunity
- Reminders set 3 days before deadline
- Status tracking (pending/completed/cancelled)

✅ **Smart Notifications**
- Type classification (new_job, deadline_reminder, trending, event)
- Read/unread tracking
- Link to opportunity details

✅ **User-friendly UI**
- Dropdown notifications panel
- Separate events/calendar view
- Badge counts for pending items

## 🔧 Testing

### Test API Endpoints
```bash
# 1. Add new opportunity (triggers automation)
curl -X POST http://localhost:5000/api/opportunities/add \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Job",
    "company": "Test Company",
    "type": "job",
    "deadline": "2025-12-31",
    ...
  }'

# 2. Get notifications for user
curl http://localhost:5000/api/opportunities/notifications/USER_ID

# 3. Get events for user
curl http://localhost:5000/api/opportunities/events/USER_ID
```

## 📝 Notes

- Notifications persist in MongoDB
- Events auto-create with 3-day pre-deadline reminders
- All users get the same opportunities/notifications/events
- System refreshes every 30 seconds for real-time updates
- Support for multiple opportunity types (job, internship, hackathon, course)

## 🎉 Ready to Use!

Your PlaceMate app now has:
- ✅ Automatic notifications for new jobs
- ✅ Calendar event integration
- ✅ Smart reminder system
- ✅ User-friendly notification center
- ✅ Real-time updates

Start posting opportunities and watch the automation in action! 🚀
