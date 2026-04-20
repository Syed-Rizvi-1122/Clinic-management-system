"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AppointmentController_1 = require("../controllers/AppointmentController");
const AuthMiddleware_1 = require("../middleware/AuthMiddleware");
const User_1 = require("../models/User");
const router = (0, express_1.Router)();
router.post('/book', AuthMiddleware_1.protect, (0, AuthMiddleware_1.authorize)(User_1.UserRole.PATIENT), AppointmentController_1.bookAppointment);
router.get('/my-appointments', AuthMiddleware_1.protect, (0, AuthMiddleware_1.authorize)(User_1.UserRole.PATIENT), AppointmentController_1.getPatientAppointments);
router.post('/admin/:id', AuthMiddleware_1.protect, (0, AuthMiddleware_1.authorize)(User_1.UserRole.ADMIN), AppointmentController_1.adminApproveReject);
router.get('/admin-queue', AuthMiddleware_1.protect, (0, AuthMiddleware_1.authorize)(User_1.UserRole.ADMIN), AppointmentController_1.getAdminQueue);
router.post('/doctor/:id', AuthMiddleware_1.protect, (0, AuthMiddleware_1.authorize)(User_1.UserRole.DOCTOR), AppointmentController_1.doctorAcceptReject);
router.get('/doctor-pipeline', AuthMiddleware_1.protect, (0, AuthMiddleware_1.authorize)(User_1.UserRole.DOCTOR), AppointmentController_1.getDoctorPipeline);
exports.default = router;
//# sourceMappingURL=AppointmentRoutes.js.map