// routes/jobRoutes.js
const express = require('express');
const Job = require('../models/Job');
const Application = require('../models/Application');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();



// Route: Get all jobs with pagination
router.get('/allJobs', async (req, res) => {
    console.log("Inside All Jobs")
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  try {
    const { rows: jobs, count: totalJobs } = await Job.findAndCountAll({
      limit,
      offset,
    });
    res.json({
      jobs,
      currentPage: page,
      totalPages: Math.ceil(totalJobs / limit),
    });
  } catch (error) {
    console.error("Error fetching jobs:", error);
    res.status(500).json({ message: 'Error fetching jobs.' });
  }
});

module.exports = router;



