const nodemailer = require("nodemailer");
require("dotenv").config();

// Create email transporter
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Send email function
const sendEmail = async (to, subject, htmlContent) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: to,
      subject: subject,
      html: htmlContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.response);
    return { success: true, info };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error: error.message };
  }
};

// Email template for new opportunity
const newOpportunityTemplate = (opportunity, userName) => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0;">🎉 New Opportunity Alert!</h1>
      </div>
      <div style="background: #f5f5f5; padding: 30px; border-radius: 0 0 8px 8px;">
        <p>Hi <strong>${userName}</strong>,</p>
        
        <p>A new <strong>${opportunity.type}</strong> opportunity has been posted on <strong>PlaceMate</strong>!</p>
        
        <div style="background: white; padding: 20px; border-left: 4px solid #667eea; margin: 20px 0;">
          <h2 style="margin-top: 0; color: #333;">${opportunity.title}</h2>
          <p><strong>Company:</strong> ${opportunity.company}</p>
          <p><strong>Location:</strong> ${opportunity.location}</p>
          <p><strong>Duration:</strong> ${opportunity.duration}</p>
          <p><strong>Salary:</strong> ${opportunity.salary}</p>
          <p><strong>Application Deadline:</strong> ${new Date(opportunity.deadline).toLocaleDateString()}</p>
          <p><strong>Type:</strong> ${opportunity.type.charAt(0).toUpperCase() + opportunity.type.slice(1)}</p>
          ${opportunity.remote ? '<p style="color: green;"><strong>✓ Remote Available</strong></p>' : ''}
          <p>${opportunity.description}</p>
        </div>
        
        <div style="background: white; padding: 20px; margin: 20px 0;">
          <h3 style="color: #333;">Requirements:</h3>
          <ul>
            ${opportunity.requirements.map((req) => `<li>${req}</li>`).join("")}
          </ul>
        </div>
        
        <a href="http://localhost:5174/opportunity/${opportunity._id}" style="display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0;">
          View Full Details
        </a>
        
        <p style="margin-top: 30px; color: #666; font-size: 12px;">
          You received this email because you're registered on PlaceMate. 
          <a href="http://localhost:5174" style="color: #667eea;">Visit PlaceMate</a>
        </p>
      </div>
    </div>
  `;
};

// Email template for deadline reminder
const deadlineReminderTemplate = (opportunity, userName, daysLeft) => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0;">⏰ Application Deadline Reminder!</h1>
      </div>
      <div style="background: #fff3f5; padding: 30px; border-radius: 0 0 8px 8px;">
        <p>Hi <strong>${userName}</strong>,</p>
        
        <p>This is a reminder that the application deadline is approaching for:</p>
        
        <div style="background: white; padding: 20px; border-left: 4px solid #f5576c; margin: 20px 0;">
          <h2 style="margin-top: 0; color: #333;">${opportunity.title}</h2>
          <p><strong>Company:</strong> ${opportunity.company}</p>
          <p style="font-size: 18px; color: #f5576c;"><strong>⏰ Deadline in ${daysLeft} days!</strong></p>
          <p><strong>Application Deadline:</strong> ${new Date(opportunity.deadline).toLocaleDateString()}</p>
          <p>${opportunity.description}</p>
        </div>
        
        <a href="http://localhost:5174/opportunity/${opportunity._id}" style="display: inline-block; background: #f5576c; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0;">
          Apply Now
        </a>
        
        <p style="margin-top: 30px; color: #666; font-size: 12px;">
          Don't miss this opportunity! Apply before the deadline.
        </p>
      </div>
    </div>
  `;
};

// Email template for event reminders
const eventReminderTemplate = (event, userName, daysLeft) => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0;">📅 Upcoming Event Reminder!</h1>
      </div>
      <div style="background: #f0f4ff; padding: 30px; border-radius: 0 0 8px 8px;">
        <p>Hi <strong>${userName}</strong>,</p>
        
        <p>You have an upcoming event in your calendar:</p>
        
        <div style="background: white; padding: 20px; border-left: 4px solid #667eea; margin: 20px 0;">
          <h2 style="margin-top: 0; color: #333;">📌 ${event.title}</h2>
          <p><strong>Company:</strong> ${event.company}</p>
          <p><strong>Event Date:</strong> ${new Date(event.eventDate).toLocaleDateString()}</p>
          <p style="font-size: 18px; color: #667eea;"><strong>⏰ ${daysLeft} day(s) away!</strong></p>
          <p>${event.description}</p>
        </div>
        
        <a href="http://localhost:5174/dashboard" style="display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0;">
          View Calendar
        </a>
        
        <p style="margin-top: 30px; color: #666; font-size: 12px;">
          This is an automated reminder from PlaceMate.
        </p>
      </div>
    </div>
  `;
};

module.exports = {
  sendEmail,
  newOpportunityTemplate,
  deadlineReminderTemplate,
  eventReminderTemplate,
};
