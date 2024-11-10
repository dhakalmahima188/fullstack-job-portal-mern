// routes/jobRoutes.js
const express = require('express');
const Job = require('../models/Job');
const Application = require('../models/Application');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Route: Get applications for jobs posted by the company (Company only)
router.get('/company-applications', authMiddleware, async (req, res) => {
  if (req.user.role !== 'company') return res.status(403).json({ message: 'Forbidden' });

  try {
    const jobs = await Job.findAll({
      where: { companyId: req.user.id },
      include: Application,
    });
    res.json(jobs);
  } catch (error) {
    console.error("Error fetching applications:", error);
    res.status(500).json({ message: 'Error fetching applications.' });
  }
});

// Route: Add a new job (Company only)
router.post('/', authMiddleware, async (req, res) => {
  if (req.user.role !== 'company') return res.status(403).json({ message: 'Forbidden' });

  try {
    const job = await Job.create({ ...req.body, companyId: req.user.id });
    res.status(201).json(job);
  } catch (error) {
    console.error("Error creating job:", error);
    res.status(500).json({ message: 'Error creating job.' });
  }
});

// Route: Update a job (Company only)
router.put('/:id', authMiddleware, async (req, res) => {
  if (req.user.role !== 'company') return res.status(403).json({ message: 'Forbidden' });

  try {
    // Check if the job exists and belongs to the requesting company
    const job = await Job.findOne({ where: { id: req.params.id, companyId: req.user.id } });
    if (!job) return res.status(404).json({ message: 'Job not found or unauthorized' });

    // Specify allowed fields for update
    const allowedUpdates = ['title', 'description', 'location', 'salary'];
    const updates = Object.keys(req.body);

    // Validate that all provided fields are allowed
    const isValidUpdate = updates.every((update) => allowedUpdates.includes(update));
    if (!isValidUpdate) return res.status(400).json({ message: 'Invalid updates' });

    // Update job with the allowed fields
    updates.forEach((update) => {
      job[update] = req.body[update];
    });

    await job.save();
    res.json(job);
  } catch (error) {
    console.error("Error updating job:", error);
    res.status(500).json({ message: 'Error updating job.' });
  }
});

// Route: Delete a job (Company only)
router.delete('/:id', authMiddleware, async (req, res) => {
  if (req.user.role !== 'company') return res.status(403).json({ message: 'Forbidden' });

  try {
    const job = await Job.findOne({ where: { id: req.params.id, companyId: req.user.id } });
    if (!job) return res.status(404).json({ message: 'Job not found' });

    await job.destroy();
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error("Error deleting job:", error);
    res.status(500).json({ message: 'Error deleting job.' });
  }
});

// Route: Get all jobs with pagination
router.get('/', async (req, res) => {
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
