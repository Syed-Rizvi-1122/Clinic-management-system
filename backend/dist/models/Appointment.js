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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentStatus = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const uuid_1 = require("uuid");
var AppointmentStatus;
(function (AppointmentStatus) {
    AppointmentStatus["PENDING_ADMIN_APPROVAL"] = "PENDING_ADMIN_APPROVAL";
    AppointmentStatus["PENDING_DOCTOR_ACTION"] = "PENDING_DOCTOR_ACTION";
    AppointmentStatus["SCHEDULED"] = "SCHEDULED";
    AppointmentStatus["COMPLETED"] = "COMPLETED";
    AppointmentStatus["REJECTED_BY_ADMIN"] = "REJECTED_BY_ADMIN";
    AppointmentStatus["REJECTED_BY_DOCTOR"] = "REJECTED_BY_DOCTOR";
    AppointmentStatus["CANCELLED_BY_PATIENT"] = "CANCELLED_BY_PATIENT";
})(AppointmentStatus || (exports.AppointmentStatus = AppointmentStatus = {}));
const AppointmentSchema = new mongoose_1.Schema({
    _id: { type: String, default: uuid_1.v4 },
    patientId: { type: String, ref: 'PatientProfile', required: true },
    doctorId: { type: String, ref: 'DoctorProfile', required: true },
    date: { type: Date, required: true },
    slotTime: { type: String, required: true },
    status: { type: String, enum: Object.values(AppointmentStatus), default: AppointmentStatus.PENDING_ADMIN_APPROVAL },
    reason: { type: String, required: true, minlength: 10 },
    adminNotes: { type: String },
    doctorNotes: { type: String },
    prescriptionId: { type: String, ref: 'Prescription' },
    invoiceId: { type: String, ref: 'Invoice' },
    isDeleted: { type: Boolean, default: false },
}, { timestamps: true });
exports.default = mongoose_1.default.model('Appointment', AppointmentSchema);
//# sourceMappingURL=Appointment.js.map