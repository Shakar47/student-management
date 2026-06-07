const express = require('express');
const router  = express.Router();
const { students, getNextId } = require('../data');

// ─── REST Functionality 1: GET all students (JSON) ───────────────────────────
// GET /api/students
router.get('/students', (req, res) => {
  res.status(200).json({
    success: true,
    count: students.length,
    data: students,
  });
});

// ─── REST Functionality 2: POST create a new student (JSON) ──────────────────
// POST /api/students
router.post('/students', (req, res) => {
  const { name, matric, course, gpa } = req.body;

  // Basic validation
  if (!name || !matric || !course || !gpa) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, matric, course, and gpa.',
    });
  }

  const newStudent = { id: getNextId(), name, matric, course, gpa: parseFloat(gpa) };
  students.push(newStudent);

  res.status(201).json({
    success: true,
    message: 'Student created successfully.',
    data: newStudent,
  });
});

module.exports = router;
