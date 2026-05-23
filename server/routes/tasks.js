import express from 'express';
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getAllTags,
  getAnalytics
} from '../controllers/taskController.js';
import { protectRoute } from '../middleware/authMiddleware.js';

const router = express.Router();

// All task routes are protected
router.use(protectRoute);

// GET analytics
router.get('/analytics/stats', getAnalytics);

// GET all tags with statistics
router.get('/tags/all', getAllTags);

// GET all tasks (with optional tag filter)
router.get('/', getAllTasks);

// GET single task
router.get('/:id', getTaskById);

// POST create task
router.post('/', createTask);

// PUT update task
router.put('/:id', updateTask);

// DELETE task
router.delete('/:id', deleteTask);

export default router;
