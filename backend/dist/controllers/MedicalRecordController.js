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
exports.getPendingUpdates = exports.adminApproveUpdate = exports.submitUpdateReq = exports.getMedicalRecord = void 0;
const MedicalRecord_1 = __importDefault(require("../models/MedicalRecord"));
const DataUpdateReq_1 = __importStar(require("../models/DataUpdateReq"));
const DoctorProfile_1 = __importDefault(require("../models/DoctorProfile"));
const getMedicalRecord = async (req, res) => {
    try {
        const { patientId } = req.params;
        const record = await MedicalRecord_1.default.findOne({ patientId })
            .populate('clinicalNotesHistory.doctorId', 'fullName specialty');
        if (!record) {
            return res.status(404).json({ message: 'Medical record not found' });
        }
        res.status(200).json(record);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.getMedicalRecord = getMedicalRecord;
const submitUpdateReq = async (req, res) => {
    try {
        const { patientId, field, oldValue, newValue, justification } = req.body;
        const doctor = await DoctorProfile_1.default.findOne({ userId: req.user?.id });
        if (!doctor)
            return res.status(404).json({ message: 'Doctor profile not found' });
        const updateReq = new DataUpdateReq_1.default({
            doctorId: doctor._id,
            patientId,
            field,
            oldValue,
            newValue,
            justification
        });
        await updateReq.save();
        res.status(201).json({ message: 'Update request submitted for admin approval', updateReq });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.submitUpdateReq = submitUpdateReq;
const audit_1 = require("../utils/audit");
const adminApproveUpdate = async (req, res) => {
    try {
        const { id } = req.params;
        const { action, adminReason } = req.body;
        const updateReq = await DataUpdateReq_1.default.findById(id);
        if (!updateReq)
            return res.status(404).json({ message: 'Request not found' });
        if (action === 'APPROVE') {
            const field = updateReq.field;
            const newValue = updateReq.newValue;
            await MedicalRecord_1.default.findOneAndUpdate({ patientId: updateReq.patientId }, { [field]: newValue }, { upsert: true });
            updateReq.status = DataUpdateReq_1.UpdateRequestStatus.APPROVED;
        }
        else {
            updateReq.status = DataUpdateReq_1.UpdateRequestStatus.REJECTED;
        }
        updateReq.adminReason = adminReason;
        await updateReq.save();
        // Log the audit event
        await (0, audit_1.logAudit)(req.user?.id, req.user?.role, action, 'MedicalRecordUpdate', id, { field: updateReq.field, newValue: updateReq.newValue, status: updateReq.status }, String(req.ip));
        res.status(200).json({ message: `Update request ${action.toLowerCase()}d`, updateReq });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.adminApproveUpdate = adminApproveUpdate;
const getPendingUpdates = async (req, res) => {
    try {
        const updates = await DataUpdateReq_1.default.find({ status: DataUpdateReq_1.UpdateRequestStatus.PENDING })
            .populate('doctorId', 'fullName')
            .populate('patientId', 'fullName');
        res.status(200).json(updates);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.getPendingUpdates = getPendingUpdates;
//# sourceMappingURL=MedicalRecordController.js.map