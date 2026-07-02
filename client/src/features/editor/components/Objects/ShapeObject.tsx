// ============================================================
// PrintCraft Studio — Shape Object (Konva)
// Supports: rectangle, circle, triangle, star, polygon, arrow, heart, line, ellipse
// ============================================================

import { Rect, Circle, RegularPolygon, Star, Arrow, Line, Ellipse, Shape } from 'react-konva';
import type Konva from 'konva';
import type { ShapeObject as ShapeObjType } from '@shared/types/design.types';

interface Props {
  obj: ShapeObjType;
  isSelected: boolean;
  onTransformEnd: (node: Konva.Node) => void;
  onDragEnd: (node: Konva.Node) => void;
}

const commonProps = (obj: ShapeObjType) => ({
  id: obj.id,
  x: obj.x,
  y: obj.y,
  opacity: obj.opacity,
  rotation: obj.rotation,
  scaleX: obj.scaleX,
  scaleY: obj.scaleY,
  draggable: !obj.locked,
  fill: obj.fill,
  shadowColor: obj.shadow.enabled ? obj.shadow.color : undefined,
  shadowBlur: obj.shadow.enabled ? obj.shadow.blur : undefined,
  shadowOffsetX: obj.shadow.enabled ? obj.shadow.offsetX : undefined,
  shadowOffsetY: obj.shadow.enabled ? obj.shadow.offsetY : undefined,
  stroke: obj.stroke.enabled ? obj.stroke.color : undefined,
  strokeWidth: obj.stroke.enabled ? obj.stroke.width : undefined,
  dash: obj.stroke.enabled && obj.stroke.dashArray ? obj.stroke.dashArray : undefined,
  globalCompositeOperation: obj.blendMode as any,
});

export function ShapeObj({ obj, isSelected, onTransformEnd, onDragEnd }: Props) {
  const eventHandlers = {
    onDragEnd: (e: Konva.KonvaEventObject<DragEvent>) => onDragEnd(e.target),
    onTransformEnd: (e: Konva.KonvaEventObject<Event>) => onTransformEnd(e.target),
  };

  switch (obj.shapeType) {
    case 'rectangle':
      return (
        <Rect
          {...commonProps(obj)}
          width={obj.width}
          height={obj.height}
          cornerRadius={obj.cornerRadius || 0}
          {...eventHandlers}
        />
      );

    case 'circle':
      return (
        <Circle
          {...commonProps(obj)}
          x={obj.x + obj.width / 2}
          y={obj.y + obj.height / 2}
          radius={Math.min(obj.width, obj.height) / 2}
          {...eventHandlers}
        />
      );

    case 'ellipse':
      return (
        <Ellipse
          {...commonProps(obj)}
          x={obj.x + obj.width / 2}
          y={obj.y + obj.height / 2}
          radiusX={obj.width / 2}
          radiusY={obj.height / 2}
          {...eventHandlers}
        />
      );

    case 'triangle':
      return (
        <RegularPolygon
          {...commonProps(obj)}
          x={obj.x + obj.width / 2}
          y={obj.y + obj.height / 2}
          sides={3}
          radius={Math.min(obj.width, obj.height) / 2}
          {...eventHandlers}
        />
      );

    case 'polygon':
      return (
        <RegularPolygon
          {...commonProps(obj)}
          x={obj.x + obj.width / 2}
          y={obj.y + obj.height / 2}
          sides={obj.sides || 6}
          radius={Math.min(obj.width, obj.height) / 2}
          {...eventHandlers}
        />
      );

    case 'star':
      return (
        <Star
          {...commonProps(obj)}
          x={obj.x + obj.width / 2}
          y={obj.y + obj.height / 2}
          numPoints={obj.numPoints || 5}
          innerRadius={obj.innerRadius || Math.min(obj.width, obj.height) / 4}
          outerRadius={obj.outerRadius || Math.min(obj.width, obj.height) / 2}
          {...eventHandlers}
        />
      );

    case 'arrow':
      return (
        <Arrow
          {...commonProps(obj)}
          points={obj.points || [0, 0, obj.width, 0]}
          pointerLength={12}
          pointerWidth={12}
          {...eventHandlers}
        />
      );

    case 'line':
      return (
        <Line
          {...commonProps(obj)}
          points={obj.points || [0, 0, obj.width, obj.height]}
          stroke={obj.fill}
          strokeWidth={obj.stroke.enabled ? obj.stroke.width : 2}
          {...eventHandlers}
        />
      );

    case 'heart':
      return (
        <Shape
          {...commonProps(obj)}
          sceneFunc={(context, shape) => {
            const w = obj.width;
            const h = obj.height;
            context.beginPath();
            context.moveTo(w / 2, h);
            context.bezierCurveTo(w / 2, h * 0.7, 0, h * 0.4, 0, h * 0.25);
            context.bezierCurveTo(0, 0, w / 4, 0, w / 2, h * 0.25);
            context.bezierCurveTo(w * 3 / 4, 0, w, 0, w, h * 0.25);
            context.bezierCurveTo(w, h * 0.4, w / 2, h * 0.7, w / 2, h);
            context.closePath();
            context.fillStrokeShape(shape);
          }}
          width={obj.width}
          height={obj.height}
          {...eventHandlers}
        />
      );

    default:
      return (
        <Rect
          {...commonProps(obj)}
          width={obj.width}
          height={obj.height}
          {...eventHandlers}
        />
      );
  }
}
