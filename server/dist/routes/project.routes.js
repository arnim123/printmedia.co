"use strict";
// ============================================================
// PrintCraft Studio — Project Routes
// ============================================================
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Project_1 = require("../models/Project");
const auth_1 = require("../middleware/auth");
const errorHandler_1 = require("../middleware/errorHandler");
const router = (0, express_1.Router)();
// GET /api/projects — List user projects
router.get('/', auth_1.auth, async (req, res, next) => {
    try {
        const { page = 1, limit = 20, sort = '-updatedAt', search } = req.query;
        const query = { userId: req.userId };
        if (search)
            query.name = { $regex: search, $options: 'i' };
        const projects = await Project_1.Project.find(query)
            .sort(sort)
            .skip((Number(page) - 1) * Number(limit))
            .limit(Number(limit))
            .select('-pages.objects -versions');
        const total = await Project_1.Project.countDocuments(query);
        res.json({ success: true, data: projects, pagination: { page: Number(page), limit: Number(limit), total } });
    }
    catch (err) {
        next(err);
    }
});
// GET /api/projects/:id — Get project by ID
router.get('/:id', auth_1.auth, async (req, res, next) => {
    try {
        const project = await Project_1.Project.findOne({ _id: req.params.id, userId: req.userId });
        if (!project)
            throw new errorHandler_1.AppError('Project not found', 404);
        res.json({ success: true, data: project });
    }
    catch (err) {
        next(err);
    }
});
// POST /api/projects — Create project
router.post('/', auth_1.auth, async (req, res, next) => {
    try {
        const project = await Project_1.Project.create({ ...req.body, userId: req.userId });
        res.status(201).json({ success: true, data: project });
    }
    catch (err) {
        next(err);
    }
});
// PUT /api/projects/:id — Update project
router.put('/:id', auth_1.auth, async (req, res, next) => {
    try {
        const project = await Project_1.Project.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, { ...req.body, $push: { versions: { data: req.body.pages, timestamp: new Date() } } }, { new: true });
        if (!project)
            throw new errorHandler_1.AppError('Project not found', 404);
        res.json({ success: true, data: project });
    }
    catch (err) {
        next(err);
    }
});
// DELETE /api/projects/:id — Delete project
router.delete('/:id', auth_1.auth, async (req, res, next) => {
    try {
        const project = await Project_1.Project.findOneAndDelete({ _id: req.params.id, userId: req.userId });
        if (!project)
            throw new errorHandler_1.AppError('Project not found', 404);
        res.json({ success: true, message: 'Project deleted' });
    }
    catch (err) {
        next(err);
    }
});
// POST /api/projects/:id/duplicate — Duplicate project
router.post('/:id/duplicate', auth_1.auth, async (req, res, next) => {
    try {
        const original = await Project_1.Project.findOne({ _id: req.params.id, userId: req.userId });
        if (!original)
            throw new errorHandler_1.AppError('Project not found', 404);
        const duplicate = await Project_1.Project.create({
            userId: req.userId,
            name: `${original.name} (Copy)`,
            productType: original.productType,
            productSizeId: original.productSizeId,
            pages: original.pages,
            status: 'draft',
        });
        res.status(201).json({ success: true, data: duplicate });
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
//# sourceMappingURL=project.routes.js.map