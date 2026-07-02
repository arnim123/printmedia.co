"use strict";
// ============================================================
// PrintCraft Studio — Export Routes
// ============================================================
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const pdf_lib_1 = require("pdf-lib");
const router = (0, express_1.Router)();
// POST /api/export/pdf — Generate PDF from design data
router.post('/pdf', auth_1.auth, async (req, res, next) => {
    try {
        const { pages, width, height, dpi = 300 } = req.body;
        const pdfDoc = await pdf_lib_1.PDFDocument.create();
        // Convert mm to PDF points (1 point = 1/72 inch)
        const pdfWidth = (width / 25.4) * 72;
        const pdfHeight = (height / 25.4) * 72;
        for (const pageData of pages) {
            const page = pdfDoc.addPage([pdfWidth, pdfHeight]);
            // Set background
            if (pageData.background?.color) {
                const hex = pageData.background.color;
                const r = parseInt(hex.slice(1, 3), 16) / 255;
                const g = parseInt(hex.slice(3, 5), 16) / 255;
                const b = parseInt(hex.slice(5, 7), 16) / 255;
                page.drawRectangle({
                    x: 0, y: 0, width: pdfWidth, height: pdfHeight,
                    color: (0, pdf_lib_1.rgb)(r, g, b),
                });
            }
            // Render text objects
            for (const obj of pageData.objects || []) {
                if (obj.type === 'text') {
                    const scaleX = pdfWidth / width;
                    const scaleY = pdfHeight / height;
                    const hex = obj.fill || '#000000';
                    const r = parseInt(hex.slice(1, 3), 16) / 255;
                    const g = parseInt(hex.slice(3, 5), 16) / 255;
                    const bVal = parseInt(hex.slice(5, 7), 16) / 255;
                    page.drawText(obj.text || '', {
                        x: obj.x * scaleX,
                        y: pdfHeight - (obj.y * scaleY) - (obj.fontSize * scaleY),
                        size: obj.fontSize * scaleY,
                        color: (0, pdf_lib_1.rgb)(r, g, bVal),
                    });
                }
            }
        }
        const pdfBytes = await pdfDoc.save();
        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'attachment; filename="design.pdf"',
            'Content-Length': pdfBytes.length,
        });
        res.send(Buffer.from(pdfBytes));
    }
    catch (err) {
        next(err);
    }
});
// POST /api/export/json — Export design as JSON
router.post('/json', auth_1.auth, async (req, res, next) => {
    try {
        const designData = req.body;
        res.set({
            'Content-Type': 'application/json',
            'Content-Disposition': 'attachment; filename="design.json"',
        });
        res.json(designData);
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
//# sourceMappingURL=export.routes.js.map