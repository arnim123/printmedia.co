"use strict";
// ============================================================
// PrintCraft Studio — Asset, Product, Upload, Export Routes
// ============================================================
Object.defineProperty(exports, "__esModule", { value: true });
// ---------- asset.routes.ts ----------
const express_1 = require("express");
const index_1 = require("../models/index");
const router = (0, express_1.Router)();
router.get('/', async (req, res, next) => {
    try {
        const { type, category, search, page = 1, limit = 40 } = req.query;
        const query = {};
        if (type)
            query.type = type;
        if (category)
            query.category = category;
        if (search)
            query.$text = { $search: search };
        const assets = await index_1.Asset.find(query)
            .skip((Number(page) - 1) * Number(limit))
            .limit(Number(limit));
        const total = await index_1.Asset.countDocuments(query);
        res.json({ success: true, data: assets, pagination: { page: Number(page), limit: Number(limit), total } });
    }
    catch (err) {
        next(err);
    }
});
router.get('/:id', async (req, res, next) => {
    try {
        const asset = await index_1.Asset.findById(req.params.id);
        res.json({ success: true, data: asset });
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
//# sourceMappingURL=asset.routes.js.map