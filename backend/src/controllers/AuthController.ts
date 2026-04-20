import { Request, Response } from 'express';
import User, { UserRole, UserStatus } from '../models/User';
import PatientProfile from '../models/PatientProfile';
import { generateToken, generateRefreshToken } from '../services/AuthService';
import { registerSchema, loginSchema } from '../utils/validation';
import mongoose from 'mongoose';

export const registerPatient = async (req: Request, res: Response) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const validatedData = registerSchema.parse(req.body);

    const userExists = await User.findOne({ email: validatedData.email });
    if (userExists) {
      await session.abortTransaction();
      session.endSession();
      return res.status(409).json({ message: 'An account with this email already exists' });
    }

    const user = new User({
      email: validatedData.email,
      passwordHash: validatedData.password,
      role: UserRole.PATIENT,
      status: UserStatus.UNVERIFIED,
    });

    await user.save({ session });

    const patientProfile = new PatientProfile({
      userId: user._id,
      fullName: validatedData.fullName,
      dob: new Date(validatedData.dob),
      gender: validatedData.gender,
      phone: validatedData.phone,
      bloodGroup: validatedData.bloodGroup,
      emergencyContact: validatedData.emergencyContact,
    });

    await patientProfile.save({ session });

    await session.commitTransaction();
    session.endSession();

    // In a real app, send verification email here

    res.status(201).json({
      message: 'Registration successful. Please verify your email.',
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error: any) {
    await session.abortTransaction();
    session.endSession();
    if (error.errors) {
      return res.status(400).json({ message: 'Validation failed', errors: error.errors });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const validatedData = loginSchema.parse(req.body);

    const user = await User.findOne({ email: validatedData.email });
    if (!user || user.isDeleted) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (user.status === UserStatus.UNVERIFIED) {
      return res.status(403).json({ message: 'Please verify your email address' });
    }

    if (user.status === UserStatus.INACTIVE) {
      return res.status(403).json({ message: 'Your account has been deactivated. Contact your administrator.' });
    }

    const isMatch = await user.comparePassword(validatedData.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken({ id: (user._id as any).toString(), role: user.role });
    const refreshToken = generateRefreshToken({ id: (user._id as any).toString(), role: user.role });

    res.status(200).json({
      message: 'Login successful',
      token,
      refreshToken,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error: any) {
    if (error.errors) {
      return res.status(400).json({ message: 'Validation failed', errors: error.errors });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
