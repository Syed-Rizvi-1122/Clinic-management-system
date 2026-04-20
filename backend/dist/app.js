"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
const AuthRoutes_1 = __importDefault(require("./routes/AuthRoutes"));
const DoctorRoutes_1 = __importDefault(require("./routes/DoctorRoutes"));
const AppointmentRoutes_1 = __importDefault(require("./routes/AppointmentRoutes"));
const MedicalRecordRoutes_1 = __importDefault(require("./routes/MedicalRecordRoutes"));
const PrescriptionRoutes_1 = __importDefault(require("./routes/PrescriptionRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
// Middleware
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Routes
app.use('/api/auth', AuthRoutes_1.default);
app.use('/api/doctors', DoctorRoutes_1.default);
app.use('/api/appointments', AppointmentRoutes_1.default);
app.use('/api/records', MedicalRecordRoutes_1.default);
app.use('/api/prescriptions', PrescriptionRoutes_1.default);
// Basic Route
app.use('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'ClinicOS API is running' });
});
exports.default = app;
//# sourceMappingURL=app.js.map