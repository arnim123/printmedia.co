// ============================================================
// PrintCraft Studio — Barcode Object (Konva)
// Generates barcode as SVG, renders to canvas
// ============================================================

import { useRef, useEffect, useState } from 'react';
import { Image } from 'react-konva';
import type Konva from 'konva';
import JsBarcode from 'jsbarcode';
import type { BarcodeObject as BarcodeObjType } from '@shared/types/design.types';

interface Props {
  obj: BarcodeObjType;
  isSelected: boolean;
  onTransformEnd: (node: Konva.Node) => void;
  onDragEnd: (node: Konva.Node) => void;
}

export function BarcodeObj({ obj, isSelected, onTransformEnd, onDragEnd }: Props) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    try {
      // Create an SVG element for barcode
      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');

      JsBarcode(svg, obj.data || '123456789', {
        format: obj.format,
        lineColor: obj.lineColor,
        background: obj.background,
        displayValue: obj.displayValue,
        fontSize: obj.fontSize,
        width: 2,
        height: 80,
        margin: 10,
      });

      // Convert SVG to data URL
      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(svg);
      const dataUrl = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgString)));

      const img = new window.Image();
      img.onload = () => setImage(img);
      img.src = dataUrl;
    } catch (err) {
      console.error('Barcode generation failed:', err);
    }
  }, [obj.data, obj.format, obj.lineColor, obj.background, obj.displayValue, obj.fontSize]);

  if (!image) return null;

  return (
    <Image
      id={obj.id}
      x={obj.x}
      y={obj.y}
      width={obj.width}
      height={obj.height}
      image={image}
      opacity={obj.opacity}
      rotation={obj.rotation}
      scaleX={obj.scaleX}
      scaleY={obj.scaleY}
      draggable={!obj.locked}
      shadowColor={obj.shadow.enabled ? obj.shadow.color : undefined}
      shadowBlur={obj.shadow.enabled ? obj.shadow.blur : undefined}
      shadowOffsetX={obj.shadow.enabled ? obj.shadow.offsetX : undefined}
      shadowOffsetY={obj.shadow.enabled ? obj.shadow.offsetY : undefined}
      onDragEnd={(e) => onDragEnd(e.target)}
      onTransformEnd={(e) => onTransformEnd(e.target)}
    />
  );
}
