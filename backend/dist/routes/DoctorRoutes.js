"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const DoctorController_1 = require("../controllers/DoctorController");
const AuthMiddleware_1 = require("../middleware/AuthMiddleware");
const User_1 = require("../models/User");
const router = (0, express_1.Router)();
// Publicly accessible for logged-in patients
router.get('/', AuthMiddleware_1.protect, DoctorController_1.getAllDoctors);
router.get('/:id', AuthMiddleware_1.protect, DoctorController_1.getDoctorById);
// Doctor specific routes
router.get('/schedule/:userId', AuthMiddleware_1.protect, (0, AuthMiddleware_1.authorize)(User_1.UserRole.DOCTOR, User_1.UserRole.ADMIN), DoctorController_1.getDoctorSchedule);
router.put('/schedule/:userId', AuthMiddleware_1.protect, (0, AuthMiddleware_1.authorize)(User_1.UserRole.DOCTOR), DoctorController_1.updateDoctorSchedule);
router.put('/fee/:userId', AuthMiddleware_1.protect, (0, AuthMiddleware_1.authorize)(User_1.UserRole.DOCTOR), DoctorController_1.updateConsultationFee);
exports.default = router;
//# sourceMappingURL=DoctorRoutes.js.map