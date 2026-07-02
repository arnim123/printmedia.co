// ============================================================
// PrintCraft Studio — Text Object (Konva)
// ============================================================

import { useRef, useEffect, useCallback, useState } from 'react';
import { Text, Group } from 'react-konva';
import type Konva from 'konva';
import type { TextObject as TextObjType } from '@shared/types/design.types';
import { useEditorStore } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';

interface Props {
  obj: TextObjType;
  isSelected: boolean;
  onTransformEnd: (node: Konva.Node) => void;
  onDragEnd: (node: Konva.Node) => void;
}

export function TextObject({ obj, isSelected, onTransformEnd, onDragEnd }: Props) {
  const textRef = useRef<Konva.Text>(null);
  const [isEditing, setIsEditing] = useState(false);
  const updateObject = useEditorStore(s => s.updateObject);
  const pushState = useHistoryStore(s => s.pushState);

  const getTextDecoration = () => {
    if (obj.textDecoration === 'underline') return 'underline';
    if (obj.textDecoration === 'line-through') return 'line-through';
    return '';
  };

  const getDisplayText = () => {
    let text = obj.text;
    switch (obj.textTransform) {
      case 'uppercase': return text.toUpperCase();
      case 'lowercase': return text.toLowerCase();
      case 'capitalize': return text.replace(/\b\w/g, c => c.toUpperCase());
      default: return text;
    }
  };

  // Double-click to edit
  const handleDblClick = useCallback(() => {
    if (obj.locked) return;

    const node = textRef.current;
    if (!node) return;
    const stage = node.getStage();
    if (!stage) return;

    setIsEditing(true);

    // Get position on screen
    const textPosition = node.getAbsolutePosition();
    const stageContainer = stage.container();
    const stageRect = stageContainer.getBoundingClientRect();

    // Create textarea
    const textarea = document.createElement('textarea');
    textarea.value = obj.text;
    textarea.style.position = 'fixed';
    textarea.style.top = `${stageRect.top + textPosition.y}px`;
    textarea.style.left = `${stageRect.left + textPosition.x}px`;
    textarea.style.width = `${node.width() * node.getAbsoluteScale().x}px`;
    textarea.style.height = `${node.height() * node.getAbsoluteScale().y}px`;
    textarea.style.fontSize = `${obj.fontSize * node.getAbsoluteScale().x}px`;
    textarea.style.fontFamily = obj.fontFamily;
    textarea.style.fontWeight = String(obj.fontWeight);
    textarea.style.fontStyle = obj.fontStyle;
    textarea.style.color = obj.fill;
    textarea.style.border = '2px solid #6366F1';
    textarea.style.borderRadius = '4px';
    textarea.style.padding = `${obj.padding}px`;
    textarea.style.margin = '0';
    textarea.style.overflow = 'hidden';
    textarea.style.background = 'rgba(255,255,255,0.95)';
    textarea.style.outline = 'none';
    textarea.style.resize = 'none';
    textarea.style.lineHeight = String(obj.lineHeight);
    textarea.style.letterSpacing = `${obj.letterSpacing}px`;
    textarea.style.textAlign = obj.textAlign;
    textarea.style.zIndex = '10000';

    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    const handleBlur = () => {
      pushState();
      updateObject(obj.id, { text: textarea.value });
      document.body.removeChild(textarea);
      setIsEditing(false);
    };

    textarea.addEventListener('blur', handleBlur);
    textarea.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        textarea.blur();
      }
      if (e.key === 'Enter' && !e.shiftKey) {
        textarea.blur();
      }
    });
  }, [obj, updateObject, pushState]);

  return (
    <Text
      ref={textRef}
      id={obj.id}
      x={obj.x}
      y={obj.y}
      width={obj.width}
      height={obj.height}
      text={getDisplayText()}
      fontFamily={obj.fontFamily}
      fontSize={obj.fontSize}
      fontStyle={`${obj.fontWeight} ${obj.fontStyle}`}
      textDecoration={getTextDecoration()}
      align={obj.textAlign}
      lineHeight={obj.lineHeight}
      letterSpacing={obj.letterSpacing}
      fill={obj.fill}
      opacity={obj.opacity}
      rotation={obj.rotation}
      scaleX={obj.scaleX}
      scaleY={obj.scaleY}
      padding={obj.padding}
      draggable={!obj.locked}
      visible={!isEditing}
      shadowColor={obj.shadow.enabled ? obj.shadow.color : undefined}
      shadowBlur={obj.shadow.enabled ? obj.shadow.blur : undefined}
      shadowOffsetX={obj.shadow.enabled ? obj.shadow.offsetX : undefined}
      shadowOffsetY={obj.shadow.enabled ? obj.shadow.offsetY : undefined}
      stroke={obj.stroke.enabled ? obj.stroke.color : undefined}
      strokeWidth={obj.stroke.enabled ? obj.stroke.width : undefined}
      globalCompositeOperation={obj.blendMode as any}
      onDblClick={handleDblClick}
      onDblTap={handleDblClick}
      onDragEnd={(e) => onDragEnd(e.target)}
      onTransformEnd={(e) => onTransformEnd(e.target)}
    />
  );
}
