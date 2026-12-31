const mongoose = require('mongoose');
const Student = require('../models/student');

// Helper to validate MongoDB ObjectId
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// POST /students - Add a new student record (201 Created)
const createStudent = async (req, res) => {
  try {
    const { name, email, age, course, enrollmentDate } = req.body;
    const student = await Student.create({ name, email, age, course, enrollmentDate });
    return res.status(201).json(student);
  } catch (error) {
    // Duplicate email error (MongoDB code 11000)
    if (error.code === 11000) {
      return res.status(400).json({
        error: `A student with email '${req.body.email}' already exists.`
      });
    }
    // Mongoose validation error (e.g., missing fields, age < 18)
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    return res.status(500).json({ error: 'Server error while creating student.' });
  }
};

// GET /students - Get all students (with optional ?minAge= query)
const getStudents = async (req, res) => {
  try {
    const filter = {};
    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (Number.isNaN(minAge)) {
        return res.status(400).json({ error: 'minAge must be a valid number.' });
      }
      filter.age = { $gte: minAge };
    }

    const students = await Student.find(filter).sort({ enrollmentDate: -1 });
    return res.status(200).json(students);
  } catch (error) {
    return res.status(500).json({ error: 'Server error while fetching students.' });
  }
};

// GET /students/:id - Fetch a student by ID (404 if not found)
const getStudentById = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ error: `Invalid MongoDB ObjectId: '${id}'.` });
  }

  try {
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ error: `Student with ID '${id}' not found.` });
    }
    return res.status(200).json(student);
  } catch (error) {
    return res.status(500).json({ error: 'Server error while fetching student.' });
  }
};

// PUT /students/:id - Update a student's age or details (using $set)
const updateStudent = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ error: `Invalid MongoDB ObjectId: '${id}'.` });
  }

  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ error: `Student with ID '${id}' not found.` });
    }
    return res.status(200).json(updatedStudent);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        error: `A student with email '${req.body.email}' already exists.`
      });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    return res.status(500).json({ error: 'Server error while updating student.' });
  }
};

// DELETE /students/:id - Delete a student from the database
const deleteStudent = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ error: `Invalid MongoDB ObjectId: '${id}'.` });
  }

  try {
    const deletedStudent = await Student.findByIdAndDelete(id);
    if (!deletedStudent) {
      return res.status(404).json({ error: `Student with ID '${id}' not found.` });
    }
    return res.status(200).json({
      message: `Student '${deletedStudent.name}' deleted successfully.`,
      student: deletedStudent
    });
  } catch (error) {
    return res.status(500).json({ error: 'Server error while deleting student.' });
  }
};

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent
};