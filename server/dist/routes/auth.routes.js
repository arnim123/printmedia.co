"use strict";
// ============================================================
// PrintCraft Studio — Auth Routes
// ============================================================
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = require("../models/User");
const auth_1 = require("../middleware/auth");
const errorHandler_1 = require("../middleware/errorHandler");
const router = (0, express_1.Router)();
// POST /api/auth/register
router.post('/register', async (req, res, next) => {
    try {
        const { email, password, name } = req.body;
        if (!email || !password || !name) {
            throw new errorHandler_1.AppError('Email, password, and name are required', 400);
        }
        const existing = await User_1.User.findOne({ email });
        if (existing)
            throw new errorHandler_1.AppError('Email already registered', 409);
        const user = await User_1.User.create({ email, password, name });
        const token = jsonwebtoken_1.default.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET || 'printcraft-dev-secret', { expiresIn: '7d' });
        res.status(201).json({
            success: true,
            data: { user: { id: user._id, email: user.email, name: user.name, role: user.role }, token },
        });
    }
    catch (err) {
        next(err);
    }
});
// POST /api/auth/login
router.post('/login', async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            throw new errorHandler_1.AppError('Email and password are required', 400);
        const user = await User_1.User.findOne({ email }).select('+password');
        if (!user)
            throw new errorHandler_1.AppError('Invalid credentials', 401);
        const isMatch = await user.comparePassword(password);
        if (!isMatch)
            throw new errorHandler_1.AppError('Invalid credentials', 401);
        const token = jsonwebtoken_1.default.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET || 'printcraft-dev-secret', { expiresIn: '7d' });
        res.json({
            success: true,
            data: { user: { id: user._id, email: user.email, name: user.name, role: user.role, plan: user.plan }, token },
        });
    }
    catch (err) {
        next(err);
    }
});
// GET /api/auth/me
router.get('/me', auth_1.auth, async (req, res, next) => {
    try {
        const user = await User_1.User.findById(req.userId);
        if (!user)
            throw new errorHandler_1.AppError('User not found', 404);
        res.json({
            success: true,
            data: { id: user._id, email: user.email, name: user.name, role: user.role, plan: user.plan, brandKit: user.brandKit },
        });
    }
    catch (err) {
        next(err);
    }
});
// PUT /api/auth/profile
router.put('/profile', auth_1.auth, async (req, res, next) => {
    try {
        const updates = req.body;
        const user = await User_1.User.findByIdAndUpdate(req.userId, updates, { new: true });
        if (!user)
            throw new errorHandler_1.AppError('User not found', 404);
        res.json({ success: true, data: user });
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
//# sourceMappingURL=auth.routes.js.map