"use strict";
// ============================================================
// PrintCraft Studio — Upload Routes
// ============================================================
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const index_1 = require("../models/index");
const auth_1 = require("../middleware/auth");
const upload_1 = require("../middleware/upload");
const router = (0, express_1.Router)();
router.post('/', auth_1.auth, upload_1.upload.single('file'), async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, error: 'No file uploaded' });
        }
        const fileRecord = await index_1.Upload.create({
            userId: req.userId,
            filename: req.file.filename,
            originalName: req.file.originalname,
            mimetype: req.file.mimetype,
            size: req.file.size,
            url: `/uploads/${req.file.filename}`,
        });
        res.status(201).json({ success: true, data: fileRecord });
    }
    catch (err) {
        next(err);
    }
});
router.get('/', auth_1.auth, async (req, res, next) => {
    try {
        const uploads = await index_1.Upload.find({ userId: req.userId }).sort('-createdAt');
        res.json({ success: true, data: uploads });
    }
    catch (err) {
        next(err);
    }
});
router.delete('/:id', auth_1.auth, async (req, res, next) => {
    try {
        await index_1.Upload.findOneAndDelete({ _id: req.params.id, userId: req.userId });
        res.json({ success: true, message: 'File deleted' });
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
//# sourceMappingURL=upload.routes.js.map