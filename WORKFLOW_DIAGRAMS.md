# PlaceMate - Complete Notification Flow Diagram

## 🔄 Complete Automation Workflow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    NEW OPPORTUNITY POSTED                                   │
│                    (API Call to /api/opportunities/add)                     │
└────────────────────────────┬────────────────────────────────────────────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
                    ▼                 ▼
            ┌──────────────────┐  ┌──────────────────┐
            │ Save to Database │  │ Get All Users    │
            │ Create Oppty     │  │ from DB          │
            └────────┬─────────┘  └────────┬─────────┘
                     │                     │
                     └────────┬────────────┘
                              │
                    ┌─────────┴─────────┐
                    │                   │
                    ▼                   ▼
            ┌──────────────────┐  ┌──────────────────┐
            │ Send In-App      │  │ Send Emails      │
            │ Notifications    │  │ to All Users     │
            │ to All Users     │  │ HTML Template    │
            └────────┬─────────┘  └────────┬─────────┘
                     │                     │
                     │   ┌─────────────────┘
                     │   │
                     ▼   ▼
            ┌──────────────────────────┐
            │ Create Calendar Events   │
            │ for All Users            │
            │ With 3-Day Reminder      │
            └────────┬─────────────────┘
                     │
                ┌────┴─────────────────┐
                │                      │
                ▼                      ▼
        ┌──────────────┐      ┌──────────────────┐
        │ Users Get:   │      │ Mark Oppty as    │
        │ ✅ Email     │      │ Notification Sent│
        │ ✅ Badge     │      │ in Database      │
        │ ✅ Event     │      └──────────────────┘
        └──────┬───────┘
               │
        ┌──────┴──────────────────────────────┐
        │                                     │
        ▼                                     ▼
   ┌─────────────────────┐          ┌─────────────────────┐
   │ 3 Days Before       │          │ 24 Hours Before     │
   │ Deadline            │          │ Event Date          │
   │                     │          │                     │
   │ Scheduler Checks    │          │ Scheduler Checks    │
   │ Every Hour:         │          │ Every Hour:         │
   │ ⏰ 1:00 AM ✓        │          │ ⏰ 1:00 AM ✓        │
   │ ⏰ 2:00 AM ✓        │          │ ⏰ 2:00 AM ✓        │
   │ ... (24/7)          │          │ ... (24/7)          │
   └────────┬────────────┘          └────────┬────────────┘
            │                                │
            ▼                                ▼
   ┌─────────────────────┐          ┌─────────────────────┐
   │ Send Deadline       │          │ Send Event          │
   │ Reminder Email      │          │ Reminder Email      │
   │                     │          │                     │
   │ Subject:            │          │ Subject:            │
   │ ⏰ Deadline Reminder │          │ 📅 Event Reminder   │
   │                     │          │                     │
   │ Contains:           │          │ Contains:           │
   │ - Days Left Counter │          │ - Event Date        │
   │ - "Apply Now" BTN   │          │ - Company Info      │
   │ - Details           │          │ - Event Details     │
   └─────────────────────┘          └─────────────────────┘
            │                                │
            └────────────┬──────────────────┘
                         │
                         ▼
                ┌─────────────────────┐
                │ User Gets Email     │
                │ in Gmail Inbox      │
                │                     │
                │ ✅ New Opportunity  │
                │ ⏰ Deadline Warning │
                │ 📅 Event Reminder   │
                └─────────────────────┘
```

## 🌊 Hourly Scheduler Loop

```
┌─────────────────────────────────────────────────────────────────┐
│                      SCHEDULER LOOP                             │
│                   (Runs Every 1 Hour)                          │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ▼
                  ┌──────────────────────┐
                  │ Check Current Time   │
                  └──────────┬───────────┘
                             │
                   ┌─────────┴─────────┐
                   │                   │
                   ▼                   ▼
        ┌────────────────────┐  ┌────────────────────┐
        │ Find Oppty with    │  │ Find Events 24hrs  │
        │ Deadline in 3 Days │  │ Before Today       │
        └────────┬───────────┘  └────────┬───────────┘
                 │                       │
                 ▼                       ▼
        ┌────────────────────┐  ┌────────────────────┐
        │ For Each Oppty:    │  │ For Each Event:    │
        │ - Get All Users    │  │ - Get User Email   │
        │ - Send Email       │  │ - Send Email       │
        │ - Log Success      │  │ - Log Success      │
        │ - Handle Errors    │  │ - Handle Errors    │
        └────────┬───────────┘  └────────┬───────────┘
                 │                       │
                 └───────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │ Wait 1 Hour           │
                  └──────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │ Repeat...            │
                  │ (24/7 Automatic)     │
                  └──────────────────────┘
```

## 📧 Email Flow Details

```
┌────────────────────────────────────────────────────────────────┐
│                    COMPOSE EMAIL                               │
│                  (emailService.js)                             │
└────────────────────────────────────────────────────────────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
                    ▼                 ▼
        ┌──────────────────┐  ┌──────────────────┐
        │ Template Engine  │  │ Add User Data    │
        │ (HTML)           │  │ - User Name      │
        └────────┬─────────┘  │ - Oppty Details  │
                 │            │ - Dates          │
                 │            │ - Links          │
                 │            └────────┬─────────┘
                 │                     │
                 └────────┬────────────┘
                          │
                          ▼
                ┌──────────────────────┐
                │ Gmail Transporter    │
                │ (nodemailer)         │
                └──────────┬───────────┘
                           │
                    ┌──────┴──────┐
                    │             │
                    ▼             ▼
            ┌──────────────┐  ┌──────────────┐
            │ Authenticate │  │ Prepare Email│
            │ with         │  │ Headers:     │
            │ Email +      │  │ - From       │
            │ App Password │  │ - To         │
            │ (2FA)        │  │ - Subject    │
            └──────┬───────┘  │ - HTML Body  │
                   │          └──────┬───────┘
                   └────┬────────────┘
                        │
                        ▼
                ┌──────────────────┐
                │ Send via SMTP    │
                │ Gmail Server     │
                └──────────┬───────┘
                           │
                    ┌──────┴──────┐
                    │             │
                    ▼             ▼
                ┌────────┐   ┌──────────┐
                │ Success│   │ Error    │
                │ ✅ 250 │   │ ❌ Log   │
                │        │   │ Retry    │
                └────────┘   └──────────┘
```

## 🔔 In-App Notification Flow

```
┌─────────────────────────────────────────────────────────┐
│           NOTIFICATION CENTER (React Component)         │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
           ┌────────────────────────┐
           │ Component Mounts       │
           │ useEffect Hook Runs    │
           └────────────┬───────────┘
                        │
                        ▼
           ┌────────────────────────┐
           │ Fetch Notifications    │
           │ from API:              │
           │ GET /api/opportunities│
           │    /notifications/:id  │
           └────────────┬───────────┘
                        │
                        ▼
           ┌────────────────────────┐
           │ Render Notification UI │
           │ - Bell Icon with Badge │
           │ - Unread Count         │
           │ - Dropdown Panel       │
           └────────────┬───────────┘
                        │
                        ▼
           ┌────────────────────────┐
           │ Set Auto-Refresh       │
           │ Every 30 Seconds       │
           └────────────┬───────────┘
                        │
            ┌───────────┴───────────┐
            │                       │
            ▼                       ▼
    ┌──────────────┐      ┌─────────────────┐
    │ User Clicks  │      │ Auto-Refresh    │
    │ Bell Icon    │      │ Fetches New     │
    │              │      │ Notifications   │
    │ Shows        │      │ Updates UI      │
    │ Dropdown     │      │ Real-time! ✅   │
    └──────────────┘      └─────────────────┘
```

## 📊 Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│                         API Request                         │
│                    /api/opportunities/add                   │
│                                                              │
└────────────┬─────────────────────────────────────────────────┘
             │
             ▼
    ┌────────────────────┐
    │  Backend Routes    │
    │ (opportunities.js) │
    └────────┬───────────┘
             │
    ┌────────┴────────────────────┐
    │                             │
    ▼                             ▼
┌────────────────┐        ┌──────────────────┐
│ Opportunity    │        │ Notification     │
│ Model          │        │ Model            │
│ - Save New     │        │ - Create for     │
│ - Mark Tracked │        │   All Users      │
│ - Set Reminder │        │ - Link Oppty     │
└────┬───────────┘        └──────┬───────────┘
     │                           │
     │  ┌────────────────────────┘
     │  │
     ▼  ▼
┌──────────────────┐
│ Email Service    │
│ - Get User Email │
│ - Render HTML    │
│ - Send via Gmail │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Event Model      │
│ - Create Events  │
│ - Set Reminder   │
│ - Link Users     │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Response to API  │
│ (Success/Error)  │
└──────────────────┘
```

## ⏱️ Timeline Example

```
2025-11-15 (Today)
│
│ 10:00 AM - New Job Posted
│ ├─ Email sent immediately ✅
│ ├─ Notification created ✅
│ └─ Event created ✅
│
│ 11:00 AM - Hourly scheduler check
│ └─ No deadline/events due
│
│ 12:00 PM - Hourly scheduler check
│ └─ No deadline/events due
│
│ ... (checks every hour)
│
2025-11-18 (3 Days Before Deadline)
│
│ 09:00 AM - Hourly scheduler check
│ ├─ Found opportunity with deadline 3 days away
│ ├─ Send deadline reminder email ✅
│ └─ Log success
│
│ 10:00 AM - Hourly scheduler check
│ └─ Already sent, skip
│
2025-11-20 (Deadline Day)
│
│ Users must apply before deadline
│
2025-11-21 (Event Date)
│
│ 08:00 AM - 24 hours before event
│ ├─ Hourly scheduler check
│ ├─ Found event 24 hours away
│ ├─ Send event reminder email ✅
│ └─ Log success
```

---

**This is the complete automation system in action!** 🚀
