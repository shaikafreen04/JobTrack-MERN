const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: [1, "Company name cannot be empty"],
      maxlength: [100, "Company name cannot exceed 100 characters"],
    },
    role: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
      minlength: [1, "Job role cannot be empty"],
      maxlength: [100, "Job role cannot exceed 100 characters"],
    },
    status: {
      type: String,
      enum: ["Applied", "Interview", "Selected", "Rejected"],
      default: "Applied",
    },
    applicationDate: {
      type: Date,
      default: Date.now,
      immutable: true,
    },
    jobLink: {
      type: String,
      trim: true,
      maxlength: [2048, "Job URL cannot exceed 2048 characters"],
      match: [/^https?:\/\/.+/i, "Job URL must begin with http:// or https://"],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [2000, "Notes cannot exceed 2000 characters"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);