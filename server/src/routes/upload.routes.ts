// ============================================================
// PrintCraft Studio — Upload Routes
// ============================================================

import { Router, Response, NextFunction } from 'express';
import { Upload as UploadModel } from '../models/index';
import { auth, AuthRequest } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

router.post('/', auth, upload.single('file'), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No file uploaded' });
    }

    const fileRecord = await UploadModel.create({
      userId: req.userId,
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      url: `/uploads/${req.file.filename}`,
    });

    res.status(201).json({ success: true, data: fileRecord });
  } catch (err) { next(err); }
});

router.get('/', auth, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const uploads = await UploadModel.find({ userId: req.userId }).sort('-createdAt');
    res.json({ success: true, data: uploads });
  } catch (err) { next(err); }
});

router.delete('/:id', auth, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    await UploadModel.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    res.json({ success: true, message: 'File deleted' });
  } catch (err) { next(err); }
});

export default router;
