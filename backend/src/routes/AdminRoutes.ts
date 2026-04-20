import { Router } from 'express';
import { getAllUsers, updateUserStatus, createDoctor } from '../controllers/AdminController';
import { protect, authorize } from '../middleware/AuthMiddleware';
import { UserRole } from '../models/User';

const router = Router();

router.post('/doctors', protect, authorize(UserRole.ADMIN), createDoctor);
router.get('/users', protect, authorize(UserRole.ADMIN), getAllUsers);
router.put('/users/:id/status', protect, authorize(UserRole.ADMIN), updateUserStatus);

export default router;
