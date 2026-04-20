import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import authRoutes from './routes/AuthRoutes';
import doctorRoutes from './routes/DoctorRoutes';
import appointmentRoutes from './routes/AppointmentRoutes';
import medicalRecordRoutes from './routes/MedicalRecordRoutes';
import prescriptionRoutes from './routes/PrescriptionRoutes';
import adminRoutes from './routes/AdminRoutes';

dotenv.config();

const app: Application = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/records', medicalRecordRoutes);
app.use('/api/prescriptions', prescriptionRoutes);
app.use('/api/admin', adminRoutes);

// Basic Route
app.use('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', message: 'ClinicOS API is running' });
});

export default app;
