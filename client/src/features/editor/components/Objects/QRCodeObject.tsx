// ============================================================
// PrintCraft Studio — QR Code Object (Konva)
// Generates QR code as image using 'qrcode' library
// ============================================================

import { useRef, useEffect, useState } from 'react';
import { Image } from 'react-konva';
import type Konva from 'konva';
import QRCode from 'qrcode';
import type { QRCodeObject as QRCodeObjType } from '@shared/types/design.types';

interface Props {
  obj: QRCodeObjType;
  isSelected: boolean;
  onTransformEnd: (node: Konva.Node) => void;
  onDragEnd: (node: Konva.Node) => void;
}

export function QRCodeObj({ obj, isSelected, onTransformEnd, onDragEnd }: Props) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const generate = async () => {
      try {
        const dataUrl = await QRCode.toDataURL(obj.data || 'https://example.com', {
          width: Math.max(obj.width, 200),
          margin: obj.includeMargin ? 2 : 0,
          color: {
            dark: obj.fgColor,
            light: obj.bgColor,
          },
          errorCorrectionLevel: obj.level,
        });

        const img = new window.Image();
        img.onload = () => setImage(img);
        img.src = dataUrl;
      } catch (err) {
        console.error('QR Code generation failed:', err);
      }
    };

    generate();
  }, [obj.data, obj.fgColor, obj.bgColor, obj.includeMargin, obj.level, obj.width]);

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
