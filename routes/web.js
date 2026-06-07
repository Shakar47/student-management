const express = require('express');
const router  = express.Router();
const { students, getNextId } = require('../data');

// ─── Functionality 1: View All Students (HTML page) ──────────────────────────
router.get('/', (req, res) => {
  res.render('index', { students });
});

// ─── Functionality 2: View One Student (HTML page) ───────────────────────────
router.get('/student/:id', (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).render('404');
  res.render('detail', { student });
});

// ─── Functionality 3: Show Add Form ──────────────────────────────────────────
router.get('/add', (req, res) => {
  res.render('add');
});

// ─── Functionality 4: Handle Add Form Submission ─────────────────────────────
router.post('/add', (req, res) => {
  const { name, matric, course, gpa } = req.body;
  const newStudent = { id: getNextId(), name, matric, course, gpa: parseFloat(gpa) };
  students.push(newStudent);
  res.redirect('/');
});

// ─── Functionality 5: Show Edit Form ─────────────────────────────────────────
router.get('/edit/:id', (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).render('404');
  res.render('edit', { student });
});

// Handle Edit Form Submission
router.post('/edit/:id', (req, res) => {
  const idx = students.findIndex(s => s.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).render('404');
  const { name, matric, course, gpa } = req.body;
  students[idx] = { ...students[idx], name, matric, course, gpa: parseFloat(gpa) };
  res.redirect('/');
});

// Handle Delete
router.post('/delete/:id', (req, res) => {
  const idx = students.findIndex(s => s.id === parseInt(req.params.id));
  if (idx !== -1) students.splice(idx, 1);
  res.redirect('/');
});

module.exports = router;
