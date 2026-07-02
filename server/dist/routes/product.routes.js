"use strict";
// ============================================================
// PrintCraft Studio — Product Routes
// ============================================================
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const index_1 = require("../models/index");
const router = (0, express_1.Router)();
router.get('/', async (req, res, next) => {
    try {
        const { category } = req.query;
        const query = { isActive: true };
        if (category)
            query.category = category;
        const products = await index_1.Product.find(query).sort('category name');
        res.json({ success: true, data: products });
    }
    catch (err) {
        next(err);
    }
});
router.get('/:slug', async (req, res, next) => {
    try {
        const product = await index_1.Product.findOne({ slug: req.params.slug, isActive: true });
        res.json({ success: true, data: product });
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
//# sourceMappingURL=product.routes.js.map