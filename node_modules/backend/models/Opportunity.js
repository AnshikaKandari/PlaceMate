const mongoose = require("mongoose");

const opportunitySchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  type: { type: String, enum: ["job", "internship", "hackathon", "course"] },
  location: String,
  duration: String,
  description: String,
  requirements: [String],
  deadline: String,
  posted: { type: String, default: new Date().toISOString().split('T')[0] },
  salary: String,
  remote: Boolean,
  trending: Boolean,
  applicants: Number,
  image: String,
  createdAt: { type: Date, default: Date.now },
  notificationSent: { type: Boolean, default: false }
});

module.exports = mongoose.model("Opportunity", opportunitySchema);
