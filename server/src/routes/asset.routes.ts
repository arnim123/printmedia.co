// ============================================================
// PrintCraft Studio — Asset, Product, Upload, Export Routes
// ============================================================

// ---------- asset.routes.ts ----------
import { Router, Request, Response, NextFunction } from 'express';
import { Asset } from '../models/index';

const router = Router();

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { type, category, search, page = 1, limit = 40 } = req.query;
    const query: any = {};
    if (type) query.type = type;
    if (category) query.category = category;
    if (search) query.$text = { $search: search as string };

    const assets = await Asset.find(query)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await Asset.countDocuments(query);
    res.json({ success: true, data: assets, pagination: { page: Number(page), limit: Number(limit), total } });
  } catch (err) { next(err); }
});

router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const asset = await Asset.findById(req.params.id);
    res.json({ success: true, data: asset });
  } catch (err) { next(err); }
});

export default router;
