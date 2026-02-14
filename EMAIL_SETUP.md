# PlaceMate Email & Notification Setup Guide

## 🚀 Quick Setup Instructions

### Step 1: Configure Gmail for App Passwords

Since Gmail blocks direct password login for security, follow these steps:

#### For Gmail Users:

1. **Enable 2-Factor Authentication (if not already enabled):**
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Click on "2-Step Verification"
   - Follow the steps to enable it

2. **Generate App Password:**
   - Go to [App Passwords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and "Windows Computer" (or your device)
   - Google will generate a 16-character password
   - Copy this password

3. **Update `.env` file:**
   ```
   EMAIL_SERVICE=gmail
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
   ```

### Step 2: Update .env File

Edit `backend/.env`:

```properties
MONGO_URI=mongodb://localhost:27017/campusconnect
PORT=5000
JWT_SECRET=your_secret_key_here
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
NOTIFICATION_CHECK_INTERVAL=3600000
```

### Step 3: Restart Backend Server

```bash
cd d:\Campus-Connect-main\backend
node index.js
```

You should see:
```
✅ Notification scheduler initialized
```

## 📧 Email Features

### 1. New Opportunity Email
- **Trigger:** When a new job is posted
- **Recipients:** All registered users
- **Content:** 
  - Job title, company, location
  - Salary, duration, type
  - Requirements list
  - Direct "View Full Details" link

### 2. Deadline Reminder Email
- **Trigger:** Automatically when deadline is within 3 days
- **Frequency:** Checked every hour
- **Recipients:** All users
- **Content:**
  - Days remaining counter
  - Opportunity details
  - Direct "Apply Now" link

### 3. Event Reminder Email
- **Trigger:** 24 hours before event date
- **Frequency:** Checked every hour
- **Recipients:** Users with event in calendar
- **Content:**
  - Event title and company
  - Event date
  - Calendar link

## 🔄 Automated Workflow

```
┌─────────────────────────────────────────────────────────┐
│ New Opportunity Posted via API                          │
└────────────────────┬────────────────────────────────────┘
                     │
         ┌───────────┴───────────┐
         │                       │
         ▼                       ▼
   Send Email to         Create In-App
   All Users            Notifications
         │                       │
         │          ┌────────────┘
         │          │
         ▼          ▼
   Create Calendar Events for All Users
   Set 3-day Reminder
         │
         ▼
   ✅ User gets Gmail + In-App Notification
         │
    ┌────┴────┐
    │          │
 3 Days      24 Hrs
    │          │
    ▼          ▼
Send Deadline  Send Event
Reminder Email Reminder Email
    │          │
    └────┬─────┘
         ▼
    ✅ User gets Reminder Email
```

## 📋 Email Templates

### Template 1: New Opportunity
```
Subject: 🎉 New {type} Opportunity: {title} at {company}

Features:
- Purple gradient header
- Company logo & details
- Salary & location info
- Requirements list
- Call-to-action button
- Professional footer
```

### Template 2: Deadline Reminder
```
Subject: ⏰ Deadline Reminder: {title} at {company}

Features:
- Pink/Red header with urgency
- Days remaining counter
- "Apply Now" button
- Company details
- Professional formatting
```

### Template 3: Event Reminder
```
Subject: 📅 Event Reminder: {title}

Features:
- Purple header
- Event date & time
- Company information
- Calendar link
- Clean design
```

## 🧪 Testing Email Features

### Test 1: Send New Opportunity Email
```bash
curl -X POST http://localhost:5000/api/opportunities/add \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Job",
    "company": "Test Corp",
    "type": "job",
    "location": "Remote",
    "duration": "Full-time",
    "description": "Test description",
    "requirements": ["JavaScript", "React"],
    "deadline": "2025-12-31",
    "salary": "100K",
    "remote": true,
    "image": "https://via.placeholder.com/300"
  }'
```

Expected: Email received immediately ✅

### Test 2: Check Deadline Reminders
- Add opportunity with deadline 2 days away
- Scheduler runs every hour
- Check email inbox for deadline reminder

### Test 3: Check Event Reminders
- Create event with date tomorrow
- Scheduler runs automatically
- Check email 24 hours before event

## 🔧 Troubleshooting

### Email Not Sending?

1. **Check .env file:**
   ```
   EMAIL_USER=your_email@gmail.com  ✓ Correct
   EMAIL_PASSWORD=app_password      ✓ 16 chars
   ```

2. **Check Gmail Settings:**
   - 2FA enabled ✓
   - App Password generated ✓
   - Less secure apps: OFF ✓

3. **Check Server Logs:**
   ```
   Backend should show: "Email sent: 250 OK"
   ```

4. **Test Email Service:**
   - Check `backend/utils/emailService.js`
   - Verify transporter configuration
   - Check error logs in console

### Scheduler Not Running?

1. **Check backend startup:**
   ```
   Server running on port 5000
   ✅ Notification scheduler initialized
   ```

2. **Check logs every hour:**
   ```
   "Checking for upcoming deadlines..."
   "Checking for upcoming events..."
   ```

3. **Restart server:**
   ```bash
   node index.js
   ```

## 📊 Configuration

### Email Service
- Service: Gmail
- Port: 587 (TLS)
- Secure: true

### Notification Schedule
- **Deadline Reminders:** Every 1 hour
- **Event Reminders:** Every 1 hour
- **Check Range:** 3 days for deadlines, 24 hrs for events

### Email Templates
- HTML formatted for better presentation
- Responsive design
- Brand colors (blue/purple gradient)
- Professional typography

## 🎯 Key Features

✅ **Fully Automated**
- No manual intervention needed
- Runs 24/7 in background
- Scheduled checks every hour

✅ **User-Friendly**
- Beautiful HTML emails
- Clear call-to-action buttons
- Mobile-responsive design

✅ **Reliable**
- Error handling
- Logging for debugging
- Retry mechanisms

✅ **Complete Integration**
- In-app notifications ✓
- Email notifications ✓
- Calendar events ✓
- 3-day reminders ✓

## 📈 Future Enhancements

- [ ] Customizable email templates
- [ ] User email preferences (opt-in/out)
- [ ] SMS notifications
- [ ] Slack integration
- [ ] Calendar integration (Google Calendar, Outlook)
- [ ] Unsubscribe links in emails
- [ ] Email analytics (open rate, click rate)

## 🎉 You're All Set!

Your PlaceMate application now has:
- ✅ Automated email notifications
- ✅ Scheduled reminders (deadline & events)
- ✅ Beautiful HTML email templates
- ✅ Real-time in-app notifications
- ✅ Calendar event integration
- ✅ 24/7 automated scheduler

**Happy emailing!** 🚀
