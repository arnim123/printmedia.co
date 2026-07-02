// ============================================================
// PrintCraft Studio — Shapes Panel
// Shape gallery organized by category
// ============================================================

import { motion } from 'framer-motion';
import {
  Square, Circle, Triangle, Pentagon, Star, Heart,
  ArrowRight, Minus, Hexagon, Octagon, Diamond
} from 'lucide-react';
import { useEditorStore, createShapeObject } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';
import type { ShapeType } from '@shared/types/design.types';

const SHAPES: { type: ShapeType; icon: React.ElementType; label: string }[] = [
  { type: 'rectangle', icon: Square, label: 'Rectangle' },
  { type: 'circle', icon: Circle, label: 'Circle' },
  { type: 'ellipse', icon: Circle, label: 'Ellipse' },
  { type: 'triangle', icon: Triangle, label: 'Triangle' },
  { type: 'polygon', icon: Hexagon, label: 'Polygon' },
  { type: 'star', icon: Star, label: 'Star' },
  { type: 'heart', icon: Heart, label: 'Heart' },
  { type: 'arrow', icon: ArrowRight, label: 'Arrow' },
  { type: 'line', icon: Minus, label: 'Line' },
];

const PRESET_COLORS = [
  '#6366F1', '#EC4899', '#EF4444', '#F97316', '#F59E0B',
  '#10B981', '#06B6D4', '#3B82F6', '#8B5CF6', '#1F2937',
  '#6B7280', '#D1D5DB', '#FFFFFF',
];

export function ShapesPanel() {
  const addObject = useEditorStore(s => s.addObject);
  const pushState = useHistoryStore(s => s.pushState);

  const addShape = (type: ShapeType, color?: string) => {
    pushState();
    const overrides: Record<string, any> = { x: 200, y: 200 };
    if (color) overrides.fill = color;

    if (type === 'line') {
      overrides.width = 200;
      overrides.height = 2;
      overrides.stroke = { enabled: true, color: color || '#6366F1', width: 2 };
      overrides.fill = 'transparent';
    } else if (type === 'arrow') {
      overrides.width = 200;
      overrides.height = 2;
      overrides.points = [0, 0, 200, 0];
    } else if (type === 'ellipse') {
      overrides.width = 160;
      overrides.height = 100;
    }

    addObject(createShapeObject(type, overrides));
  };

  return (
    <div className="p-3">
      <h3 className="text-sm font-semibold text-surface-800 mb-3">Shapes</h3>

      {/* Basic Shapes */}
      <div className="panel-section-title">Basic Shapes</div>
      <div className="grid grid-cols-3 gap-2 mb-5">
        {SHAPES.map(({ type, icon: Icon, label }, idx) => (
          <motion.button
            key={type}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.03 }}
            onClick={() => addShape(type)}
            className="flex flex-col items-center gap-1.5 py-3 rounded-xl
              border border-surface-200 hover:border-brand-300 hover:bg-brand-50/30
              transition-all group"
          >
            <Icon
              size={24}
              strokeWidth={1.5}
              className="text-surface-400 group-hover:text-brand-600 transition-colors"
            />
            <span className="text-[10px] font-medium text-surface-400 group-hover:text-brand-600">
              {label}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Quick Color Shapes */}
      <div className="panel-section-title">Quick Add with Color</div>
      <div className="space-y-2">
        {['rectangle', 'circle', 'star'].map((shapeType) => (
          <div key={shapeType} className="flex items-center gap-1.5">
            <span className="text-[10px] font-medium text-surface-400 w-14 capitalize">{shapeType}</span>
            <div className="flex gap-1 flex-wrap">
              {PRESET_COLORS.slice(0, 8).map(color => (
                <button
                  key={`${shapeType}-${color}`}
                  onClick={() => addShape(shapeType as ShapeType, color)}
                  className="w-5 h-5 rounded-md border border-surface-200 hover:scale-125 transition-transform"
                  style={{ background: color }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
