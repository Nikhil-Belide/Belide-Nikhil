const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Task = require('../models/task');

// Validate ObjectId middleware
function validateObjectId(req, res, next) {
  const { id } = req.params;
  if (id && !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid task id' });
  }
  return next();
}

// GET /api/tasks - list tasks
router.get('/', async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 }).lean();
  res.json(tasks);
});

// GET /api/tasks/:id - get single task
router.get('/:id', validateObjectId, async (req, res) => {
  const task = await Task.findById(req.params.id).lean();
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
});

// POST /api/tasks - create task
router.post('/', async (req, res) => {
  const { title, description, status, dueDate } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ message: 'Title is required' });
  }
  const task = await Task.create({ title: title.trim(), description, status, dueDate });
  res.status(201).json(task);
});

// PUT /api/tasks/:id - update task
router.put('/:id', validateObjectId, async (req, res) => {
  const { title, description, status, dueDate } = req.body;
  const update = {};
  if (title !== undefined) update.title = title;
  if (description !== undefined) update.description = description;
  if (status !== undefined) update.status = status;
  if (dueDate !== undefined) update.dueDate = dueDate;

  const task = await Task.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
});

// DELETE /api/tasks/:id - delete task
router.delete('/:id', validateObjectId, async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.status(204).send();
});

module.exports = router;
