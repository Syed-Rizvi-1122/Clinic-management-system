import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, 
    'Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character'),
  fullName: z.string().min(2),
  dob: z.string().or(z.date()),
  gender: z.enum(['Male', 'Female', 'Other']),
  phone: z.string().min(10),
  bloodGroup: z.string(),
  emergencyContact: z.object({
    name: z.string().min(2),
    relationship: z.string(),
    phone: z.string().min(10),
  }),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});
