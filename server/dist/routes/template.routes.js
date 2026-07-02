"use strict";
// ============================================================
// PrintCraft Studio — Template Routes
// ============================================================
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Template_1 = require("../models/Template");
const auth_1 = require("../middleware/auth");
const errorHandler_1 = require("../middleware/errorHandler");
const router = (0, express_1.Router)();
// GET /api/templates — List templates (public)
router.get('/', async (req, res, next) => {
    try {
        const { category, productType, search, page = 1, limit = 24 } = req.query;
        const query = {};
        if (category)
            query.category = category;
        if (productType)
            query.productType = productType;
        if (search)
            query.$text = { $search: search };
        const templates = await Template_1.Template.find(query)
            .sort('-popularity')
            .skip((Number(page) - 1) * Number(limit))
            .limit(Number(limit));
        const total = await Template_1.Template.countDocuments(query);
        res.json({ success: true, data: templates, pagination: { page: Number(page), limit: Number(limit), total } });
    }
    catch (err) {
        next(err);
    }
});
// GET /api/templates/:id
router.get('/:id', async (req, res, next) => {
    try {
        const template = await Template_1.Template.findById(req.params.id);
        if (!template)
            throw new errorHandler_1.AppError('Template not found', 404);
        res.json({ success: true, data: template });
    }
    catch (err) {
        next(err);
    }
});
// POST /api/templates — Create (admin only)
router.post('/', auth_1.auth, auth_1.adminOnly, async (req, res, next) => {
    try {
        const template = await Template_1.Template.create({ ...req.body, createdBy: req.userId });
        res.status(201).json({ success: true, data: template });
    }
    catch (err) {
        next(err);
    }
});
// PUT /api/templates/:id — Update (admin only)
router.put('/:id', auth_1.auth, auth_1.adminOnly, async (req, res, next) => {
    try {
        const template = await Template_1.Template.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!template)
            throw new errorHandler_1.AppError('Template not found', 404);
        res.json({ success: true, data: template });
    }
    catch (err) {
        next(err);
    }
});
// DELETE /api/templates/:id — Delete (admin only)
router.delete('/:id', auth_1.auth, auth_1.adminOnly, async (req, res, next) => {
    try {
        await Template_1.Template.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Template deleted' });
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
//# sourceMappingURL=template.routes.js.map