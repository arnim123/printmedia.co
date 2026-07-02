"use strict";
// ============================================================
// PrintCraft Studio — Auth Middleware
// ============================================================
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = auth;
exports.adminOnly = adminOnly;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const errorHandler_1 = require("./errorHandler");
function auth(req, _res, next) {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        return next(new errorHandler_1.AppError('Access denied. No token provided.', 401));
    }
    try {
        const secret = process.env.JWT_SECRET || 'printcraft-dev-secret';
        const decoded = jsonwebtoken_1.default.verify(token, secret);
        req.userId = decoded.userId;
        req.userRole = decoded.role;
        next();
    }
    catch (err) {
        next(new errorHandler_1.AppError('Invalid token', 401));
    }
}
function adminOnly(req, _res, next) {
    if (req.userRole !== 'admin') {
        return next(new errorHandler_1.AppError('Admin access required', 403));
    }
    next();
}
//# sourceMappingURL=auth.js.map