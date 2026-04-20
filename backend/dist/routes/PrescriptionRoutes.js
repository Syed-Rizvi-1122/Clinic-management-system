"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const PrescriptionController_1 = require("../controllers/PrescriptionController");
const AuthMiddleware_1 = require("../middleware/AuthMiddleware");
const User_1 = require("../models/User");
const router = (0, express_1.Router)();
router.post('/', AuthMiddleware_1.protect, (0, AuthMiddleware_1.authorize)(User_1.UserRole.DOCTOR), PrescriptionController_1.createPrescription);
router.get('/appointment/:appointmentId', AuthMiddleware_1.protect, PrescriptionController_1.getPrescriptionByAppointment);
exports.default = router;
//# sourceMappingURL=PrescriptionRoutes.js.map