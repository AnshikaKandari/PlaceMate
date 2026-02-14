const Opportunity = require("../models/Opportunity");
const User = require("../models/User");
const Event = require("../models/Event");
const { sendEmail, deadlineReminderTemplate, eventReminderTemplate } = require("./emailService");

// Schedule deadline reminders (runs every hour)
const scheduleDeadlineReminders = async () => {
  try {
    console.log("Checking for upcoming deadlines...");

    const today = new Date();
    const threeDaysLater = new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000);

    // Find opportunities with deadlines in the next 3 days
    const upcomingOpportunities = await Opportunity.find({
      deadline: {
        $gte: today.toISOString().split("T")[0],
        $lte: threeDaysLater.toISOString().split("T")[0],
      },
      notificationSent: false,
    });

    console.log(`Found ${upcomingOpportunities.length} opportunities with deadlines approaching`);

    // Send emails to all users
    const users = await User.find();

    for (const opportunity of upcomingOpportunities) {
      const deadlineDate = new Date(opportunity.deadline);
      const daysLeft = Math.ceil(
        (deadlineDate - today) / (1000 * 60 * 60 * 24)
      );

      for (const user of users) {
        try {
          const emailContent = deadlineReminderTemplate(
            opportunity,
            user.name,
            daysLeft
          );
          await sendEmail(
            user.email,
            `⏰ Deadline Reminder: ${opportunity.title} at ${opportunity.company}`,
            emailContent
          );
        } catch (error) {
          console.error(
            `Failed to send email to ${user.email}:`,
            error.message
          );
        }
      }

      // Mark as sent
      opportunity.notificationSent = true;
      await opportunity.save();
    }
  } catch (error) {
    console.error("Error in scheduleDeadlineReminders:", error);
  }
};

// Schedule event reminders (runs every hour)
const scheduleEventReminders = async () => {
  try {
    console.log("Checking for upcoming events...");

    const today = new Date();
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);

    // Find events with dates in the next 24 hours
    const upcomingEvents = await Event.find({
      eventDate: {
        $gte: today.toISOString().split("T")[0],
        $lte: tomorrow.toISOString().split("T")[0],
      },
      status: "pending",
    }).populate("userId");

    console.log(`Found ${upcomingEvents.length} upcoming events`);

    for (const event of upcomingEvents) {
      const eventDate = new Date(event.eventDate);
      const daysLeft = Math.ceil(
        (eventDate - today) / (1000 * 60 * 60 * 24)
      );

      try {
        const emailContent = eventReminderTemplate(
          event,
          event.userId.name,
          daysLeft
        );
        await sendEmail(
          event.userId.email,
          `📅 Event Reminder: ${event.title}`,
          emailContent
        );
      } catch (error) {
        console.error(
          `Failed to send email to ${event.userId.email}:`,
          error.message
        );
      }
    }
  } catch (error) {
    console.error("Error in scheduleEventReminders:", error);
  }
};

// Initialize notification scheduler
const initializeNotificationScheduler = () => {
  console.log("Initializing notification scheduler...");

  // Run deadline reminders every hour
  setInterval(scheduleDeadlineReminders, 3600000); // 1 hour

  // Run event reminders every hour
  setInterval(scheduleEventReminders, 3600000); // 1 hour

  // Run immediately on startup
  scheduleDeadlineReminders();
  scheduleEventReminders();

  console.log("✅ Notification scheduler initialized");
};

module.exports = {
  initializeNotificationScheduler,
  scheduleDeadlineReminders,
  scheduleEventReminders,
};
