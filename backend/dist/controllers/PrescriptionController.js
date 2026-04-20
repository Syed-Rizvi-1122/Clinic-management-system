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
exports.getPrescriptionByAppointment = exports.createPrescription = void 0;
const Prescription_1 = __importDefault(require("../models/Prescription"));
const Appointment_1 = __importStar(require("../models/Appointment"));
const DoctorProfile_1 = __importDefault(require("../models/DoctorProfile"));
const createPrescription = async (req, res) => {
    try {
        const { appointmentId, patientId, medications, generalNotes } = req.body;
        const doctor = await DoctorProfile_1.default.findOne({ userId: req.user?.id });
        if (!doctor)
            return res.status(404).json({ message: 'Doctor profile not found' });
        // Check if appointment is COMPLETED
        const appointment = await Appointment_1.default.findById(appointmentId);
        if (!appointment || appointment.status !== Appointment_1.AppointmentStatus.COMPLETED) {
            return res.status(400).json({ message: 'Prescription can only be created for completed appointments' });
        }
        const prescription = new Prescription_1.default({
            appointmentId,
            doctorId: doctor._id,
            patientId,
            medications,
            generalNotes
        });
        await prescription.save();
        // Link prescription to appointment
        appointment.prescriptionId = prescription._id;
        await appointment.save();
        res.status(201).json({ message: 'Prescription created successfully', prescription });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.createPrescription = createPrescription;
const getPrescriptionByAppointment = async (req, res) => {
    try {
        const { appointmentId } = req.params;
        const prescription = await Prescription_1.default.findOne({ appointmentId })
            .populate('doctorId', 'fullName specialty credentials')
            .populate('patientId', 'fullName dob gender');
        if (!prescription) {
            return res.status(404).json({ message: 'Prescription not found' });
        }
        res.status(200).json(prescription);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.getPrescriptionByAppointment = getPrescriptionByAppointment;
//# sourceMappingURL=PrescriptionController.js.map