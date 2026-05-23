import express from 'express';
import { signup, login, getCurrentUser, guest } from '../controllers/authController.js';
import { protectRoute } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/guest', guest);
router.post('/guest', guest);
router.post('/signup', signup);
router.post('/login', login);

// Protected routes
router.get('/me', protectRoute, getCurrentUser);

export default router;
