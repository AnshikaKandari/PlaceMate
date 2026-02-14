const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  opportunityId: { type: mongoose.Schema.Types.ObjectId, ref: "Opportunity", required: true },
  title: String,
  company: String,
  eventDate: String,
  eventTime: String,
  description: String,
  type: { type: String, enum: ["application_deadline", "interview", "event_date"], default: "application_deadline" },
  reminder: { type: Boolean, default: true },
  reminderDate: String,
  status: { type: String, enum: ["pending", "completed", "cancelled"], default: "pending" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Event", eventSchema);
