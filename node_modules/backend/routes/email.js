const express = require("express");
const User = require("../models/User");
const Opportunity = require("../models/Opportunity");
const { sendEmail, newOpportunityTemplate, deadlineReminderTemplate } = require("../utils/emailService");

const router = express.Router();

// Test email endpoint
router.post("/send-test-email", async (req, res) => {
  try {
    const { userEmail, emailType } = req.body;

    if (!userEmail) {
      return res.status(400).json({ message: "User email required" });
    }

    let subject, html;

    if (emailType === "new_opportunity") {
      const testOpportunity = {
        _id: "test123",
        title: "Test: Senior Developer",
        company: "Test Company",
        location: "Remote",
        duration: "Full-time",
        description: "This is a test email to verify your email configuration.",
        requirements: ["JavaScript", "React", "Node.js"],
        deadline: "2025-12-31",
        salary: "$150,000-$200,000/year",
        remote: true,
      };

      html = newOpportunityTemplate(testOpportunity, "Test User");
      subject = "✅ Test: New Opportunity Email";
    } else if (emailType === "deadline_reminder") {
      const testOpportunity = {
        _id: "test123",
        title: "Test: Full Stack Developer",
        company: "Tech Corp",
        deadline: "2025-11-20",
        description: "Test deadline reminder email.",
      };

      html = deadlineReminderTemplate(testOpportunity, "Test User", 2);
      subject = "⏰ Test: Deadline Reminder Email";
    } else {
      return res.status(400).json({ message: "Invalid email type" });
    }

    const result = await sendEmail(userEmail, subject, html);

    if (result.success) {
      res.json({
        message: "Test email sent successfully",
        email: userEmail,
        type: emailType,
      });
    } else {
      res.status(500).json({
        message: "Failed to send test email",
        error: result.error,
      });
    }
  } catch (error) {
    res.status(500).json({ message: "Error sending test email", error: error.message });
  }
});

// Get email configuration status
router.get("/email-status", async (req, res) => {
  try {
    const emailConfigured = !!(
      process.env.EMAIL_USER &&
      process.env.EMAIL_PASSWORD &&
      process.env.EMAIL_SERVICE
    );

    res.json({
      configured: emailConfigured,
      service: process.env.EMAIL_SERVICE,
      email: process.env.EMAIL_USER ? process.env.EMAIL_USER.replace(/(.{2})(.*)(.{2})/, "$1****$3") : "Not set",
      scheduler: "Running",
      nextDeadlineCheck: "Every hour",
      nextEventCheck: "Every hour",
    });
  } catch (error) {
    res.status(500).json({ message: "Error checking status", error: error.message });
  }
});

module.exports = router;
