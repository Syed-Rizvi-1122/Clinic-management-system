"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.registerPatient = void 0;
const User_1 = __importStar(require("../models/User"));
const PatientProfile_1 = __importDefault(require("../models/PatientProfile"));
const AuthService_1 = require("../services/AuthService");
const validation_1 = require("../utils/validation");
const mongoose_1 = __importDefault(require("mongoose"));
const registerPatient = async (req, res) => {
    const session = await mongoose_1.default.startSession();
    session.startTransaction();
    try {
        const validatedData = validation_1.registerSchema.parse(req.body);
        const userExists = await User_1.default.findOne({ email: validatedData.email });
        if (userExists) {
            await session.abortTransaction();
            session.endSession();
            return res.status(409).json({ message: 'An account with this email already exists' });
        }
        const user = new User_1.default({
            email: validatedData.email,
            passwordHash: validatedData.password,
            role: User_1.UserRole.PATIENT,
            status: User_1.UserStatus.UNVERIFIED,
        });
        await user.save({ session });
        const patientProfile = new PatientProfile_1.default({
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
    }
    catch (error) {
        await session.abortTransaction();
        session.endSession();
        if (error.errors) {
            return res.status(400).json({ message: 'Validation failed', errors: error.errors });
        }
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.registerPatient = registerPatient;
const login = async (req, res) => {
    try {
        const validatedData = validation_1.loginSchema.parse(req.body);
        const user = await User_1.default.findOne({ email: validatedData.email });
        if (!user || user.isDeleted) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        if (user.status === User_1.UserStatus.UNVERIFIED) {
            return res.status(403).json({ message: 'Please verify your email address' });
        }
        if (user.status === User_1.UserStatus.INACTIVE) {
            return res.status(403).json({ message: 'Your account has been deactivated. Contact your administrator.' });
        }
        const isMatch = await user.comparePassword(validatedData.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const token = (0, AuthService_1.generateToken)({ id: user._id.toString(), role: user.role });
        const refreshToken = (0, AuthService_1.generateRefreshToken)({ id: user._id.toString(), role: user.role });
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
    }
    catch (error) {
        if (error.errors) {
            return res.status(400).json({ message: 'Validation failed', errors: error.errors });
        }
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.login = login;
//# sourceMappingURL=AuthController.js.map