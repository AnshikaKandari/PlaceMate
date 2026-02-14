const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  opportunityId: { type: mongoose.Schema.Types.ObjectId, ref: "Opportunity" },
  title: String,
  message: String,
  type: { type: String, enum: ["new_job", "deadline_reminder", "trending", "event"], default: "new_job" },
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  link: String
});

module.exports = mongoose.model("Notification", notificationSchema);
