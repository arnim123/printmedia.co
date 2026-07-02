// ============================================================
// PrintCraft Studio — Image Object (Konva)
// ============================================================

import { useRef, useEffect, useState } from 'react';
import { Image, Group } from 'react-konva';
import Konva from 'konva';
import type { ImageObject as ImageObjType } from '@shared/types/design.types';

interface Props {
  obj: ImageObjType;
  isSelected: boolean;
  onTransformEnd: (node: Konva.Node) => void;
  onDragEnd: (node: Konva.Node) => void;
}

export function ImageObject({ obj, isSelected, onTransformEnd, onDragEnd }: Props) {
  const imageRef = useRef<Konva.Image>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => setImage(img);
    img.src = obj.src;
  }, [obj.src]);

  useEffect(() => {
    const node = imageRef.current;
    if (!node) return;

    // Apply filters
    const filters: any[] = [];
    if (obj.brightness !== 0) filters.push(Konva.Filters.Brighten);
    if (obj.contrast !== 0) filters.push(Konva.Filters.Contrast);
    if (obj.blur > 0) filters.push(Konva.Filters.Blur);
    if (obj.hue !== 0) filters.push(Konva.Filters.HSL);
    if (obj.saturation !== 0) filters.push(Konva.Filters.HSL);

    node.filters(filters.length > 0 ? filters : []);
    if (obj.brightness !== 0) node.brightness(obj.brightness);
    if (obj.contrast !== 0) node.contrast(obj.contrast);
    if (obj.blur > 0) node.blurRadius(obj.blur);
    if (obj.hue !== 0) node.hue(obj.hue);
    if (obj.saturation !== 0) node.saturation(obj.saturation);

    node.cache();
  }, [image, obj.brightness, obj.contrast, obj.blur, obj.hue, obj.saturation]);

  if (!image) return null;

  return (
    <Image
      ref={imageRef}
      id={obj.id}
      x={obj.x}
      y={obj.y}
      width={obj.width}
      height={obj.height}
      image={image}
      opacity={obj.opacity}
      rotation={obj.rotation}
      scaleX={obj.scaleX * (obj.flipX ? -1 : 1)}
      scaleY={obj.scaleY * (obj.flipY ? -1 : 1)}
      offsetX={obj.flipX ? obj.width : 0}
      offsetY={obj.flipY ? obj.height : 0}
      draggable={!obj.locked}
      crop={obj.cropWidth ? {
        x: obj.cropX || 0,
        y: obj.cropY || 0,
        width: obj.cropWidth,
        height: obj.cropHeight || obj.height,
      } : undefined}
      shadowColor={obj.shadow.enabled ? obj.shadow.color : undefined}
      shadowBlur={obj.shadow.enabled ? obj.shadow.blur : undefined}
      shadowOffsetX={obj.shadow.enabled ? obj.shadow.offsetX : undefined}
      shadowOffsetY={obj.shadow.enabled ? obj.shadow.offsetY : undefined}
      stroke={obj.stroke.enabled ? obj.stroke.color : undefined}
      strokeWidth={obj.stroke.enabled ? obj.stroke.width : undefined}
      globalCompositeOperation={obj.blendMode as any}
      onDragEnd={(e) => onDragEnd(e.target)}
      onTransformEnd={(e) => onTransformEnd(e.target)}
    />
  );
}
