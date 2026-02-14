const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require("./routes/auth");
const opportunitiesRoute = require("./routes/opportunities");
const emailRoutes = require("./routes/email");

app.use("/api/auth", authRoutes);
app.use("/api/opportunities", opportunitiesRoute);
app.use("/api/email", emailRoutes);

// Import notification scheduler
const { initializeNotificationScheduler } = require("./utils/notificationScheduler");

// MongoDB Connect
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("MongoDB connected");
    // Initialize notification scheduler after DB connection
    initializeNotificationScheduler();
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

