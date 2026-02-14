const mongoose = require("mongoose");
require("dotenv").config();
const Opportunity = require("./models/Opportunity");

// Sample data
const sampleOpportunities = [];

// Generate internships
for (let i = 1; i <= 50; i++) {
  sampleOpportunities.push({
    title: `Software Engineer Intern ${i}`,
    company: ["Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix"][i % 6],
    type: "internship",
    location: ["San Francisco, CA", "New York, NY", "Seattle, WA", "Bangalore, India"][i % 4],
    duration: "3-6 months",
    description: `Join our team as a Software Engineer Intern. Work on exciting projects and learn from industry experts.`,
    requirements: ["JavaScript", "React", "Problem Solving"],
    deadline: new Date(2025, 11, 1 + (i % 30)).toISOString().split("T")[0],
    posted: new Date(2025, 10, 1 + (i % 30)).toISOString().split("T")[0],
    salary: `₹${15000 + (i % 10) * 2000}/month`,
    remote: i % 2 === 0,
    trending: i <= 5,
    applicants: Math.floor(Math.random() * 5000),
    image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
  });
}

// Generate hackathons
for (let i = 1; i <= 20; i++) {
  sampleOpportunities.push({
    title: `TechFest Hackathon ${i}`,
    company: `Hackathon Organizer ${i}`,
    type: "hackathon",
    location: ["San Francisco, CA", "New York, NY", "Toronto, Canada", "Berlin, Germany"][i % 4],
    duration: "24-48 hours",
    description: `Build innovative solutions and compete with talented developers from around the world.`,
    requirements: ["Any Language", "Teamwork", "Creativity"],
    deadline: new Date(2025, 11, 1 + (i % 30)).toISOString().split("T")[0],
    posted: new Date(2025, 10, 1 + (i % 30)).toISOString().split("T")[0],
    salary: "Free to attend",
    remote: i % 3 === 0,
    trending: i <= 3,
    applicants: Math.floor(Math.random() * 2000),
    image: "https://images.pexels.com/photos/8370608/pexels-photo-8370608.jpeg?auto=compress&cs=tinysrgb&w=800",
  });
}

// Generate courses
for (let i = 1; i <= 50; i++) {
  const topics = ["Python", "JavaScript", "React", "Node.js", "AWS", "Docker", "Kubernetes", "Machine Learning"];
  const platforms = ["Coursera", "Udemy", "edX", "LinkedIn Learning"];
  
  sampleOpportunities.push({
    title: `${topics[i % topics.length]} Mastery Course ${i}`,
    company: platforms[i % platforms.length],
    type: "course",
    location: "Online",
    duration: `${4 + (i % 12)} weeks`,
    description: `Learn ${topics[i % topics.length]} from industry experts. Complete hands-on projects and build a portfolio.`,
    requirements: ["Basic Programming", "Dedication"],
    deadline: new Date(2026, 0, 1).toISOString().split("T")[0],
    posted: new Date(2025, 10, 1 + (i % 30)).toISOString().split("T")[0],
    salary: `$${49 + (i % 50)}`,
    remote: true,
    trending: i <= 5,
    applicants: Math.floor(Math.random() * 50000),
    image: "https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=800",
  });
}

// Connect and seed
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/placemate", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log("MongoDB connected");
    
    // Clear existing opportunities
    await Opportunity.deleteMany({});
    console.log("Cleared existing opportunities");
    
    // Insert sample data
    await Opportunity.insertMany(sampleOpportunities);
    console.log(`✅ Seeded ${sampleOpportunities.length} opportunities`);
    
    process.exit(0);
  })
  .catch((err) => {
    console.error("Error:", err);
    process.exit(1);
  });
