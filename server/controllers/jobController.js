const Job = require("../models/Job");
const mongoose = require("mongoose");

const editableFields = ["company", "role", "status", "jobLink", "notes"];

const sanitizeJobData = (body) => {
  body = body || {};
  const data = {};

  for (const field of editableFields) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      data[field] = body[field];
    }
  }

  if (typeof data.jobLink === "string") {
    data.jobLink = data.jobLink.trim() || undefined;
  }

  return data;
};

const isValidJobId = (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ message: "Invalid job ID" });
    return false;
  }

  return true;
};

const createJob = async (req, res) => {
  try {
    const job = await Job.create(sanitizeJobData(req.body));
    res.status(201).json(job);
  } catch (error) {
    res.status(400).json({
      message: error.name === "ValidationError"
        ? Object.values(error.errors)[0].message
        : error.message,
    });
  }
};

const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateJob = async (req, res) => {
  if (!isValidJobId(req, res)) return;

  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      sanitizeJobData(req.body),
      { new: true, runValidators: true, context: "query" }
    );

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json(job);
  } catch (error) {
    res.status(400).json({
      message: error.name === "ValidationError"
        ? Object.values(error.errors)[0].message
        : error.message,
    });
  }
};

const deleteJob = async (req, res) => {
  if (!isValidJobId(req, res)) return;

  try {
    const job = await Job.findByIdAndDelete(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { createJob, getJobs, updateJob, deleteJob };