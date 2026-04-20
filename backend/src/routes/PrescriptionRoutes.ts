import { Router } from 'express';
import { createPrescription, getPrescriptionByAppointment } from '../controllers/PrescriptionController';
import { protect, authorize } from '../middleware/AuthMiddleware';
import { UserRole } from '../models/User';

const router = Router();

router.post('/', protect, authorize(UserRole.DOCTOR), createPrescription);
router.get('/appointment/:appointmentId', protect, getPrescriptionByAppointment);

export default router;
