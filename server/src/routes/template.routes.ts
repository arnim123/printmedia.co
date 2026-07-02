// ============================================================
// PrintCraft Studio — Template Routes
// ============================================================

import { Router, Request, Response, NextFunction } from 'express';
import { Template } from '../models/Template';
import { auth, AuthRequest, adminOnly } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';

const router = Router();

// GET /api/templates — List templates (public)
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category, productType, search, page = 1, limit = 24 } = req.query;
    const query: any = {};
    if (category) query.category = category;
    if (productType) query.productType = productType;
    if (search) query.$text = { $search: search as string };

    const templates = await Template.find(query)
      .sort('-popularity')
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await Template.countDocuments(query);
    res.json({ success: true, data: templates, pagination: { page: Number(page), limit: Number(limit), total } });
  } catch (err) { next(err); }
});

// GET /api/templates/:id
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const template = await Template.findById(req.params.id);
    if (!template) throw new AppError('Template not found', 404);
    res.json({ success: true, data: template });
  } catch (err) { next(err); }
});

// POST /api/templates — Create (admin only)
router.post('/', auth, adminOnly, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const template = await Template.create({ ...req.body, createdBy: req.userId });
    res.status(201).json({ success: true, data: template });
  } catch (err) { next(err); }
});

// PUT /api/templates/:id — Update (admin only)
router.put('/:id', auth, adminOnly, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const template = await Template.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!template) throw new AppError('Template not found', 404);
    res.json({ success: true, data: template });
  } catch (err) { next(err); }
});

// DELETE /api/templates/:id — Delete (admin only)
router.delete('/:id', auth, adminOnly, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    await Template.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Template deleted' });
  } catch (err) { next(err); }
});

export default router;
