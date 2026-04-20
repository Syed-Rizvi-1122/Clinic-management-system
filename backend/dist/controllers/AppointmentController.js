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
exports.getDoctorPipeline = exports.getAdminQueue = exports.getPatientAppointments = exports.doctorAcceptReject = exports.adminApproveReject = exports.bookAppointment = void 0;
const Appointment_1 = __importStar(require("../models/Appointment"));
const PatientProfile_1 = __importDefault(require("../models/PatientProfile"));
const DoctorProfile_1 = __importDefault(require("../models/DoctorProfile"));
const audit_1 = require("../utils/audit");
const bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, slotTime, reason } = req.body;
        const patient = await PatientProfile_1.default.findOne({ userId: req.user?.id });
        if (!patient)
            return res.status(404).json({ message: 'Patient profile not found' });
        const existingAppointment = await Appointment_1.default.findOne({
            doctorId,
            date: new Date(date),
            slotTime,
            status: { $nin: [Appointment_1.AppointmentStatus.REJECTED_BY_ADMIN, Appointment_1.AppointmentStatus.REJECTED_BY_DOCTOR, Appointment_1.AppointmentStatus.CANCELLED_BY_PATIENT] }
        });
        if (existingAppointment)
            return res.status(400).json({ message: 'This slot is already booked or pending' });
        const appointment = new Appointment_1.default({
            patientId: patient._id,
            doctorId,
            date: new Date(date),
            slotTime,
            reason,
            status: Appointment_1.AppointmentStatus.PENDING_ADMIN_APPROVAL
        });
        await appointment.save();
        res.status(201).json({ message: 'Appointment booked and awaiting admin approval', appointment });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.bookAppointment = bookAppointment;
const adminApproveReject = async (req, res) => {
    try {
        const { id } = req.params;
        const { action, adminNotes } = req.body;
        const status = action === 'APPROVE'
            ? Appointment_1.AppointmentStatus.PENDING_DOCTOR_ACTION
            : Appointment_1.AppointmentStatus.REJECTED_BY_ADMIN;
        const appointment = await Appointment_1.default.findByIdAndUpdate(id, { status, adminNotes }, { new: true });
        if (!appointment)
            return res.status(404).json({ message: 'Appointment not found' });
        await (0, audit_1.logAudit)(req.user?.id, req.user?.role, action, 'Appointment', id, { status, adminNotes }, String(req.ip));
        res.status(200).json({ message: `Appointment ${action === 'APPROVE' ? 'approved' : 'rejected'} by admin`, appointment });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.adminApproveReject = adminApproveReject;
const doctorAcceptReject = async (req, res) => {
    try {
        const { id } = req.params;
        const { action, doctorNotes } = req.body;
        let status = Appointment_1.AppointmentStatus.REJECTED_BY_DOCTOR;
        if (action === 'ACCEPT')
            status = Appointment_1.AppointmentStatus.SCHEDULED;
        else if (action === 'COMPLETE')
            status = Appointment_1.AppointmentStatus.COMPLETED;
        const appointment = await Appointment_1.default.findByIdAndUpdate(id, { status, doctorNotes }, { new: true });
        if (!appointment)
            return res.status(404).json({ message: 'Appointment not found' });
        await (0, audit_1.logAudit)(req.user?.id, req.user?.role, action, 'Appointment', id, { status, doctorNotes }, String(req.ip));
        res.status(200).json({ message: `Appointment action ${action} processed by doctor`, appointment });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.doctorAcceptReject = doctorAcceptReject;
const getPatientAppointments = async (req, res) => {
    try {
        const patient = await PatientProfile_1.default.findOne({ userId: req.user?.id });
        if (!patient)
            return res.status(404).json({ message: 'Patient profile not found' });
        const appointments = await Appointment_1.default.find({ patientId: patient._id })
            .populate('doctorId', 'fullName specialty')
            .sort({ date: -1, slotTime: -1 });
        res.status(200).json(appointments);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.getPatientAppointments = getPatientAppointments;
const getAdminQueue = async (req, res) => {
    try {
        const appointments = await Appointment_1.default.find({ status: Appointment_1.AppointmentStatus.PENDING_ADMIN_APPROVAL })
            .populate('patientId', 'fullName')
            .populate('doctorId', 'fullName specialty')
            .sort({ createdAt: 1 });
        res.status(200).json(appointments);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.getAdminQueue = getAdminQueue;
const getDoctorPipeline = async (req, res) => {
    try {
        const doctor = await DoctorProfile_1.default.findOne({ userId: req.user?.id });
        if (!doctor)
            return res.status(404).json({ message: 'Doctor profile not found' });
        const appointments = await Appointment_1.default.find({
            doctorId: doctor._id,
            status: { $in: [Appointment_1.AppointmentStatus.PENDING_DOCTOR_ACTION, Appointment_1.AppointmentStatus.SCHEDULED, Appointment_1.AppointmentStatus.COMPLETED] }
        })
            .populate('patientId', 'fullName gender dob phone')
            .sort({ date: 1, slotTime: 1 });
        res.status(200).json(appointments);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.getDoctorPipeline = getDoctorPipeline;
//# sourceMappingURL=AppointmentController.js.map