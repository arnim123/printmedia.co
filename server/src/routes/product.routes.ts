// ============================================================
// PrintCraft Studio — Product Routes
// ============================================================

import { Router, Request, Response, NextFunction } from 'express';
import { Product } from '../models/index';

const router = Router();

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category } = req.query;
    const query: any = { isActive: true };
    if (category) query.category = category;

    const products = await Product.find(query).sort('category name');
    res.json({ success: true, data: products });
  } catch (err) { next(err); }
});

router.get('/:slug', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug, isActive: true });
    res.json({ success: true, data: product });
  } catch (err) { next(err); }
});

export default router;
