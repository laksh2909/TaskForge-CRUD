import express from 'express';
import { addComment, getTaskComments, deleteComment, updateComment } from '../controllers/commentController.js';
import { protectRoute } from '../middleware/authMiddleware.js';

const router = express.Router();

// All comment routes require authentication
router.use(protectRoute);

// Add comment to task
router.post('/tasks/:taskId/comments', addComment);

// Get all comments for a task
router.get('/tasks/:taskId/comments', getTaskComments);

// Update comment
router.put('/comments/:commentId', updateComment);

// Delete comment
router.delete('/comments/:commentId', deleteComment);

export default router;
