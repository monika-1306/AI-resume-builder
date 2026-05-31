const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    fullName: String,
    email: String,
    phone: String,
    education: String,
    skills: String,
    projects: String,
    experience: String,
    summary: String,
    photo: String,
    template: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Resume", resumeSchema);