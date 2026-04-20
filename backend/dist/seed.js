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
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const User_1 = __importStar(require("./models/User"));
const PatientProfile_1 = __importDefault(require("./models/PatientProfile"));
const DoctorProfile_1 = __importDefault(require("./models/DoctorProfile"));
const AdminProfile_1 = __importDefault(require("./models/AdminProfile"));
dotenv_1.default.config();
const seedDatabase = async () => {
    try {
        await mongoose_1.default.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/clinicos');
        console.log('Connected to MongoDB for seeding...');
        // Clear existing data
        await User_1.default.deleteMany({});
        await PatientProfile_1.default.deleteMany({});
        await DoctorProfile_1.default.deleteMany({});
        await AdminProfile_1.default.deleteMany({});
        console.log('Cleared existing users and profiles.');
        // 1. Create Admin
        const adminUser = new User_1.default({
            email: 'admin@clinicos.com',
            passwordHash: 'Password@123',
            role: User_1.UserRole.ADMIN,
            status: User_1.UserStatus.ACTIVE,
        });
        await adminUser.save();
        await AdminProfile_1.default.create({
            userId: adminUser._id.toString(),
            fullName: 'System Admin',
        });
        // 2. Create Doctor
        const doctorUser = new User_1.default({
            email: 'doctor@clinicos.com',
            passwordHash: 'Password@123',
            role: User_1.UserRole.DOCTOR,
            status: User_1.UserStatus.ACTIVE,
        });
        await doctorUser.save();
        await DoctorProfile_1.default.create({
            userId: doctorUser._id.toString(),
            fullName: 'Dr. Sarah Connor',
            specialty: 'Cardiologist',
            gender: 'Female',
            credentials: 'MD, FACC',
            experienceYears: 12,
            fee: 150,
            schedule: [
                { day: 'Monday', startTime: '09:00', endTime: '17:00', slotDuration: 30 },
                { day: 'Wednesday', startTime: '09:00', endTime: '17:00', slotDuration: 30 },
            ],
        });
        // 3. Create Patient
        const patientUser = new User_1.default({
            email: 'patient@clinicos.com',
            passwordHash: 'Password@123',
            role: User_1.UserRole.PATIENT,
            status: User_1.UserStatus.ACTIVE,
        });
        await patientUser.save();
        await PatientProfile_1.default.create({
            userId: patientUser._id.toString(),
            fullName: 'John Doe',
            dob: new Date('1990-01-01'),
            gender: 'Male',
            phone: '1234567890',
            bloodGroup: 'O+',
            emergencyContact: {
                name: 'Jane Doe',
                relationship: 'Spouse',
                phone: '0987654321',
            },
        });
        console.log('Database seeded successfully!');
        console.log('--- Test Accounts (Password: Password@123) ---');
        console.log('Admin: admin@clinicos.com');
        console.log('Doctor: doctor@clinicos.com');
        console.log('Patient: patient@clinicos.com');
        process.exit(0);
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};
seedDatabase();
//# sourceMappingURL=seed.js.map