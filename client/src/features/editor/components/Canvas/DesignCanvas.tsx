// ============================================================
// PrintCraft Studio — Design Canvas (Konva)
// Handles zoom, pan, selection, smart guides, bleed area
// ============================================================

import { useRef, useCallback, useState, useEffect } from 'react';
import { Stage, Layer, Rect, Line, Group, Transformer } from 'react-konva';
import type Konva from 'konva';
import { useEditorStore } from '../../store/editorStore';
import { useUIStore } from '../../store/uiStore';
import { useHistoryStore } from '../../store/historyStore';
import { TextObject as TextObj } from '../Objects/TextObject';
import { ImageObject as ImgObj } from '../Objects/ImageObject';
import { ShapeObj } from '../Objects/ShapeObject';
import { QRCodeObj } from '../Objects/QRCodeObject';
import { BarcodeObj } from '../Objects/BarcodeObject';
import type { CanvasObject } from '@shared/types/design.types';

export function DesignCanvas() {
  const stageRef = useRef<Konva.Stage>(null);
  const transformerRef = useRef<Konva.Transformer>(null);
  const layerRef = useRef<Konva.Layer>(null);

  const activePage = useEditorStore(s => s.activePage);
  const selectedIds = useEditorStore(s => s.selectedIds);
  const setSelectedIds = useEditorStore(s => s.setSelectedIds);
  const clearSelection = useEditorStore(s => s.clearSelection);
  const updateObject = useEditorStore(s => s.updateObject);
  const pushState = useHistoryStore(s => s.pushState);

  const zoom = useUIStore(s => s.zoom);
  const panX = useUIStore(s => s.panX);
  const panY = useUIStore(s => s.panY);
  const setZoom = useUIStore(s => s.setZoom);
  const setPan = useUIStore(s => s.setPan);
  const showGrid = useUIStore(s => s.showGrid);
  const gridSize = useUIStore(s => s.gridSize);
  const showBleed = useUIStore(s => s.showBleed);
  const showSafeArea = useUIStore(s => s.showSafeArea);
  const showContextMenu = useUIStore(s => s.showContextMenu);
  const previewMode = useUIStore(s => s.previewMode);

  const [stageSize, setStageSize] = useState({ width: 800, height: 600 });
  const [isPanning, setIsPanning] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Canvas dimensions (the design area)
  const canvasWidth = activePage.width;
  const canvasHeight = activePage.height;

  // Bleed and safe margins (in pixels at current scale)
  const bleedPx = 36; // ~3mm at 300dpi
  const safePx = 60;  // ~5mm at 300dpi

  // Center offset
  const offsetX = (stageSize.width / 2 - (canvasWidth * zoom) / 2) + panX;
  const offsetY = (stageSize.height / 2 - (canvasHeight * zoom) / 2) + panY;

  // Resize observer
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      setStageSize({ width, height });
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Update transformer when selection changes
  useEffect(() => {
    const tr = transformerRef.current;
    const stage = stageRef.current;
    if (!tr || !stage) return;

    const selectedNodes = selectedIds
      .map(id => stage.findOne('#' + id))
      .filter(Boolean) as Konva.Node[];

    tr.nodes(selectedNodes);
    tr.getLayer()?.batchDraw();
  }, [selectedIds, activePage.objects]);

  // Stage click — select or deselect
  const handleStageClick = useCallback((e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
    if (e.target === stageRef.current || e.target.name() === 'canvas-bg') {
      clearSelection();
      return;
    }

    const id = e.target.id() || e.target.parent?.id();
    if (!id) return;

    if (e.evt.shiftKey || e.evt.metaKey) {
      // Multi-select
      if (selectedIds.includes(id)) {
        setSelectedIds(selectedIds.filter(sid => sid !== id));
      } else {
        setSelectedIds([...selectedIds, id]);
      }
    } else {
      setSelectedIds([id]);
    }
  }, [selectedIds, clearSelection, setSelectedIds]);

  // Wheel zoom
  const handleWheel = useCallback((e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault();

    if (e.evt.ctrlKey || e.evt.metaKey) {
      const delta = e.evt.deltaY > 0 ? 0.9 : 1.1;
      setZoom(zoom * delta);
    } else {
      setPan(panX - e.evt.deltaX, panY - e.evt.deltaY);
    }
  }, [zoom, panX, panY, setZoom, setPan]);

  // Context menu
  const handleContextMenu = useCallback((e: Konva.KonvaEventObject<PointerEvent>) => {
    e.evt.preventDefault();
    showContextMenu(e.evt.clientX, e.evt.clientY);
  }, [showContextMenu]);

  // Space + drag to pan
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !isPanning) {
        setIsPanning(true);
        if (containerRef.current) containerRef.current.style.cursor = 'grab';
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        setIsPanning(false);
        if (containerRef.current) containerRef.current.style.cursor = 'default';
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isPanning]);

  const handleStageDragStart = useCallback(() => {
    if (isPanning) {
      if (containerRef.current) containerRef.current.style.cursor = 'grabbing';
    }
  }, [isPanning]);

  const handleStageDragEnd = useCallback((e: Konva.KonvaEventObject<DragEvent>) => {
    if (isPanning) {
      setPan(e.target.x(), e.target.y());
      if (containerRef.current) containerRef.current.style.cursor = 'grab';
    }
  }, [isPanning, setPan]);

  // Object transform end — update store + push history
  const handleTransformEnd = useCallback((obj: CanvasObject, node: Konva.Node) => {
    pushState();
    updateObject(obj.id, {
      x: node.x(),
      y: node.y(),
      width: Math.max(5, node.width() * node.scaleX()),
      height: Math.max(5, node.height() * node.scaleY()),
      rotation: node.rotation(),
      scaleX: 1,
      scaleY: 1,
    });
    node.scaleX(1);
    node.scaleY(1);
  }, [updateObject, pushState]);

  const handleDragEnd = useCallback((obj: CanvasObject, node: Konva.Node) => {
    pushState();
    updateObject(obj.id, { x: node.x(), y: node.y() });
  }, [updateObject, pushState]);

  // Render canvas object by type
  const renderObject = (obj: CanvasObject) => {
    if (!obj.visible) return null;
    const commonProps = {
      key: obj.id,
      obj,
      isSelected: selectedIds.includes(obj.id),
      onTransformEnd: (node: Konva.Node) => handleTransformEnd(obj, node),
      onDragEnd: (node: Konva.Node) => handleDragEnd(obj, node),
    };

    switch (obj.type) {
      case 'text': return <TextObj {...commonProps} obj={obj as any} />;
      case 'image': return <ImgObj {...commonProps} obj={obj as any} />;
      case 'shape': return <ShapeObj {...commonProps} obj={obj as any} />;
      case 'qrcode': return <QRCodeObj {...commonProps} obj={obj as any} />;
      case 'barcode': return <BarcodeObj {...commonProps} obj={obj as any} />;
      default: return null;
    }
  };

  // Grid lines
  const gridLines = [];
  if (showGrid) {
    for (let x = 0; x <= canvasWidth; x += gridSize) {
      gridLines.push(
        <Line key={`gv-${x}`} points={[x, 0, x, canvasHeight]}
          stroke="#e4e4e7" strokeWidth={0.5} />
      );
    }
    for (let y = 0; y <= canvasHeight; y += gridSize) {
      gridLines.push(
        <Line key={`gh-${y}`} points={[0, y, canvasWidth, y]}
          stroke="#e4e4e7" strokeWidth={0.5} />
      );
    }
  }

  // Page background
  const bgColor = activePage.background.type === 'color'
    ? (activePage.background.color || '#FFFFFF')
    : '#FFFFFF';

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden checkerboard">
      <Stage
        ref={stageRef}
        width={stageSize.width}
        height={stageSize.height}
        onClick={handleStageClick}
        onTap={handleStageClick}
        onWheel={handleWheel}
        onContextMenu={handleContextMenu}
        draggable={isPanning}
        onDragStart={handleStageDragStart}
        onDragEnd={handleStageDragEnd}
        x={isPanning ? undefined : 0}
        y={isPanning ? undefined : 0}
      >
        <Layer ref={layerRef}>
          {/* Group everything with zoom/pan transform */}
          <Group x={offsetX} y={offsetY} scaleX={zoom} scaleY={zoom}>

            {/* Shadow under canvas */}
            <Rect
              x={4} y={4}
              width={canvasWidth} height={canvasHeight}
              fill="rgba(0,0,0,0.08)"
              cornerRadius={2}
              listening={false}
            />

            {/* Bleed area (outside canvas) */}
            {showBleed && (
              <Rect
                x={-bleedPx} y={-bleedPx}
                width={canvasWidth + bleedPx * 2}
                height={canvasHeight + bleedPx * 2}
                stroke="#EF4444"
                strokeWidth={1}
                dash={[6, 4]}
                listening={false}
              />
            )}

            {/* Canvas background */}
            <Rect
              name="canvas-bg"
              x={0} y={0}
              width={canvasWidth} height={canvasHeight}
              fill={bgColor}
              shadowColor="rgba(0,0,0,0.12)"
              shadowBlur={12}
              shadowOffsetY={2}
            />

            {/* Grid */}
            {gridLines}

            {/* Safe area */}
            {showSafeArea && (
              <Rect
                x={safePx} y={safePx}
                width={canvasWidth - safePx * 2}
                height={canvasHeight - safePx * 2}
                stroke="#3B82F6"
                strokeWidth={1}
                dash={[4, 4]}
                listening={false}
              />
            )}

            {/* Canvas Objects */}
            {activePage.objects.map(renderObject)}

            {/* Transformer */}
            {!previewMode && (
              <Transformer
                ref={transformerRef}
                boundBoxFunc={(oldBox, newBox) => {
                  if (newBox.width < 5 || newBox.height < 5) return oldBox;
                  return newBox;
                }}
                anchorStyleFunc={(anchor) => {
                  anchor.cornerRadius(2);
                  if (anchor.hasName('rotater')) {
                    anchor.fill('#6366F1');
                    anchor.stroke('#4F46E5');
                    anchor.cornerRadius(10);
                  }
                }}
                borderStroke="#6366F1"
                borderStrokeWidth={1.5}
                anchorStroke="#4F46E5"
                anchorFill="#FFFFFF"
                anchorSize={8}
                rotateAnchorOffset={25}
                enabledAnchors={[
                  'top-left', 'top-right', 'bottom-left', 'bottom-right',
                  'middle-left', 'middle-right', 'top-center', 'bottom-center',
                ]}
                flipEnabled={true}
                ignoreStroke={true}
                keepRatio={false}
              />
            )}
          </Group>
        </Layer>
      </Stage>
    </div>
  );
}
