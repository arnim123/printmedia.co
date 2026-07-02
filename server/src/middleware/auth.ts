// ============================================================
// PrintCraft Studio — Auth Middleware
// ============================================================

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from './errorHandler';

export interface AuthRequest extends Request {
  userId?: string;
  userRole?: string;
}

export function auth(req: AuthRequest, _res: Response, next: NextFunction) {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return next(new AppError('Access denied. No token provided.', 401));
  }

  try {
    const secret = process.env.JWT_SECRET || 'printcraft-dev-secret';
    const decoded = jwt.verify(token, secret) as { userId: string; role: string };
    req.userId = decoded.userId;
    req.userRole = decoded.role;
    next();
  } catch (err) {
    next(new AppError('Invalid token', 401));
  }
}

export function adminOnly(req: AuthRequest, _res: Response, next: NextFunction) {
  if (req.userRole !== 'admin') {
    return next(new AppError('Admin access required', 403));
  }
  next();
}
