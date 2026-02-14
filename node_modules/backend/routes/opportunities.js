const express = require("express");
const Opportunity = require("../models/Opportunity");
const Notification = require("../models/Notification");
const Event = require("../models/Event");
const User = require("../models/User");
const { sendEmail, newOpportunityTemplate } = require("../utils/emailService");

const router = express.Router();

// Add new opportunity and send notifications + emails
router.post("/add", async (req, res) => {
  try {
    const { title, company, type, location, duration, description, requirements, deadline, salary, remote, image } = req.body;

    // Create opportunity
    const opportunity = new Opportunity({
      title,
      company,
      type,
      location,
      duration,
      description,
      requirements,
      deadline,
      salary,
      remote,
      image,
      trending: true,
      applicants: 0
    });

    await opportunity.save();

    // Send notifications and emails to all users
    const allUsers = await User.find();
    
    const notificationPromises = allUsers.map(user => {
      const notification = new Notification({
        userId: user._id,
        opportunityId: opportunity._id,
        title: `New ${type}: ${title}`,
        message: `${company} just posted a new ${type}. Check it out now!`,
        type: "new_job",
        link: `/opportunity/${opportunity._id}`
      });
      return notification.save();
    });

    // Send emails
    const emailPromises = allUsers.map(user => {
      const emailContent = newOpportunityTemplate(opportunity, user.name);
      return sendEmail(
        user.email,
        `🎉 New ${type} Opportunity: ${title} at ${company}`,
        emailContent
      );
    });

    await Promise.all(notificationPromises);
    await Promise.all(emailPromises);

    // Create event for the deadline
    const eventPromises = allUsers.map(user => {
      const event = new Event({
        userId: user._id,
        opportunityId: opportunity._id,
        title: `Deadline: ${title}`,
        company: company,
        eventDate: deadline,
        description: `Application deadline for ${company} - ${title}`,
        type: "application_deadline",
        reminder: true,
        reminderDate: new Date(new Date(deadline).getTime() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      });
      return event.save();
    });

    await Promise.all(eventPromises);

    res.status(201).json({
      message: "Opportunity added and notifications sent to all users",
      opportunity,
      notificationsSent: allUsers.length,
      emailsSent: allUsers.length,
      eventsCreated: allUsers.length
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to add opportunity", error: err.message });
  }
});

// Get user notifications
router.get("/notifications/:userId", async (req, res) => {
  try {
    const notifications = await Notification.find({ userId: req.params.userId })
      .populate("opportunityId")
      .sort({ createdAt: -1 });
    
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch notifications", error: err.message });
  }
});

// Mark notification as read
router.put("/notifications/:notificationId/read", async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.notificationId,
      { read: true },
      { new: true }
    );
    res.json(notification);
  } catch (err) {
    res.status(500).json({ message: "Failed to update notification", error: err.message });
  }
});

// Get user events
router.get("/events/:userId", async (req, res) => {
  try {
    const events = await Event.find({ userId: req.params.userId })
      .populate("opportunityId")
      .sort({ eventDate: 1 });
    
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch events", error: err.message });
  }
});

// Create event for opportunity
router.post("/events", async (req, res) => {
  try {
    const { userId, opportunityId, eventDate } = req.body;
    
    const opportunity = await Opportunity.findById(opportunityId);
    
    const event = new Event({
      userId,
      opportunityId,
      title: `Deadline: ${opportunity.title}`,
      company: opportunity.company,
      eventDate: eventDate || opportunity.deadline,
      description: `Application deadline for ${opportunity.company} - ${opportunity.title}`,
      type: "application_deadline",
      reminder: true,
      reminderDate: new Date(new Date(eventDate || opportunity.deadline).getTime() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });

    await event.save();
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ message: "Failed to create event", error: err.message });
  }
});

// Update event status
router.put("/events/:eventId", async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.eventId,
      req.body,
      { new: true }
    );
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: "Failed to update event", error: err.message });
  }
});

// Delete event
router.delete("/events/:eventId", async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.eventId);
    res.json({ message: "Event deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete event", error: err.message });
  }
});

// Get all opportunities with filtering
router.get("/", async (req, res) => {
  try {
    const { type, search, limit = 50, page = 1 } = req.query;
    
    let query = {};
    
    // Filter by type if provided
    if (type) {
      query.type = type;
    }
    
    // Search in title or company
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }
    
    const skip = (page - 1) * limit;
    
    const opportunities = await Opportunity.find(query)
      .sort({ createdAt: -1, trending: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const total = await Opportunity.countDocuments(query);
    
    res.json({
      opportunities,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      limit: parseInt(limit)
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch opportunities", error: err.message });
  }
});

// Get opportunities by type (internships, hackathons, courses)
router.get("/type/:type", async (req, res) => {
  try {
    const { type } = req.params;
    const { limit = 50, page = 1, search } = req.query;
    
    let query = { type };
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } }
      ];
    }
    
    const skip = (page - 1) * limit;
    
    const opportunities = await Opportunity.find(query)
      .sort({ createdAt: -1, trending: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const total = await Opportunity.countDocuments(query);
    
    res.json({
      opportunities,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      limit: parseInt(limit)
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch opportunities", error: err.message });
  }
});

// Get single opportunity by ID
router.get("/:id", async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);
    
    if (!opportunity) {
      return res.status(404).json({ message: "Opportunity not found" });
    }
    
    res.json(opportunity);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch opportunity", error: err.message });
  }
});

// Get trending opportunities
router.get("/trending/list", async (req, res) => {
  try {
    const trending = await Opportunity.find({ trending: true })
      .sort({ createdAt: -1 })
      .limit(20);
    
    res.json(trending);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch trending opportunities", error: err.message });
  }
});

module.exports = router;
