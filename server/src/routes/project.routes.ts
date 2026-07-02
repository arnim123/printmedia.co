// ============================================================
// PrintCraft Studio — Project Routes
// ============================================================

import { Router, Response, NextFunction } from 'express';
import { Project } from '../models/Project';
import { auth, AuthRequest } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';

const router = Router();

// GET /api/projects — List user projects
router.get('/', auth, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { page = 1, limit = 20, sort = '-updatedAt', search } = req.query;
    const query: any = { userId: req.userId };
    if (search) query.name = { $regex: search, $options: 'i' };

    const projects = await Project.find(query)
      .sort(sort as string)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit))
      .select('-pages.objects -versions');

    const total = await Project.countDocuments(query);

    res.json({ success: true, data: projects, pagination: { page: Number(page), limit: Number(limit), total } });
  } catch (err) { next(err); }
});

// GET /api/projects/:id — Get project by ID
router.get('/:id', auth, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.userId });
    if (!project) throw new AppError('Project not found', 404);
    res.json({ success: true, data: project });
  } catch (err) { next(err); }
});

// POST /api/projects — Create project
router.post('/', auth, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const project = await Project.create({ ...req.body, userId: req.userId });
    res.status(201).json({ success: true, data: project });
  } catch (err) { next(err); }
});

// PUT /api/projects/:id — Update project
router.put('/:id', auth, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { ...req.body, $push: { versions: { data: req.body.pages, timestamp: new Date() } } },
      { new: true }
    );
    if (!project) throw new AppError('Project not found', 404);
    res.json({ success: true, data: project });
  } catch (err) { next(err); }
});

// DELETE /api/projects/:id — Delete project
router.delete('/:id', auth, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const project = await Project.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!project) throw new AppError('Project not found', 404);
    res.json({ success: true, message: 'Project deleted' });
  } catch (err) { next(err); }
});

// POST /api/projects/:id/duplicate — Duplicate project
router.post('/:id/duplicate', auth, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const original = await Project.findOne({ _id: req.params.id, userId: req.userId });
    if (!original) throw new AppError('Project not found', 404);

    const duplicate = await Project.create({
      userId: req.userId,
      name: `${original.name} (Copy)`,
      productType: original.productType,
      productSizeId: original.productSizeId,
      pages: original.pages,
      status: 'draft',
    });

    res.status(201).json({ success: true, data: duplicate });
  } catch (err) { next(err); }
});

export default router;
