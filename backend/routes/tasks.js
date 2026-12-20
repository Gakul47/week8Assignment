import { Router } from 'express';
import mongoose from 'mongoose';
import Task from '../models/Task.js';
import requireAuth from '../middleware/auth.js';

const router = Router();
router.use(requireAuth);

router.get('/', async (req, res, next) => {
  try { const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 }); res.json(tasks); }
  catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try {
    const title = String(req.body.title || '').trim();
    const description = String(req.body.description || '').trim();
    const { dueDate } = req.body;
    if (!title) return res.status(400).json({ message: 'Task title is required.' });
    if (title.length > 100) return res.status(400).json({ message: 'Title must be 100 characters or fewer.' });
    if (dueDate && Number.isNaN(Date.parse(dueDate))) return res.status(400).json({ message: 'Enter a valid due date.' });
    const task = await Task.create({ user: req.user._id, title, description, dueDate: dueDate || null });
    res.status(201).json(task);
  } catch (error) { next(error); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' });
    const updates = {};
    if (req.body.title !== undefined) {
      const title = String(req.body.title).trim();
      if (!title || title.length > 100) return res.status(400).json({ message: 'Title is required and must be 100 characters or fewer.' });
      updates.title = title;
    }
    if (req.body.description !== undefined) updates.description = String(req.body.description).trim();
    if (req.body.isCompleted !== undefined) {
      if (typeof req.body.isCompleted !== 'boolean') return res.status(400).json({ message: 'isCompleted must be true or false.' });
      updates.isCompleted = req.body.isCompleted;
    }
    if (req.body.dueDate !== undefined) {
      if (req.body.dueDate && Number.isNaN(Date.parse(req.body.dueDate))) return res.status(400).json({ message: 'Enter a valid due date.' });
      updates.dueDate = req.body.dueDate || null;
    }
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { $set: updates }, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    res.json(task);
  } catch (error) { next(error); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' });
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    res.status(200).json({ message: 'Task deleted successfully.', deletedId: task._id });
  } catch (error) { next(error); }
});
export default router;
