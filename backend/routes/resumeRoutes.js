const express = require("express");
const Resume = require("../models/Resume");

const router = express.Router();

router.post("/save", async (req, res) => {
  try {
    const resume = await Resume.create(req.body);

    res.status(201).json({
      message: "Resume Saved Successfully",
      resume,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
router.get("/all", async (req, res) => {
  try {
    const resumes = await Resume.find();

    res.status(200).json(resumes);
  } catch (error) {
    res.status(500).json({
      message: "Error Fetching Resumes",
    });
  }
});
router.delete("/delete/:id", async (req, res) => {
  try {
    await Resume.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Resume Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Delete Failed",
    });
  }
});
router.put("/update/:id", async (req, res) => {
  try {
    const updatedResume =
      await Resume.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.status(200).json(updatedResume);
  } catch (error) {
    res.status(500).json({
      message: "Update Failed",
    });
  }
});
router.get("/count", async (req, res) => {
  try {
    const totalResumes = await Resume.countDocuments();

    res.status(200).json({
      totalResumes,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching count",
    });
  }
});

module.exports = router;