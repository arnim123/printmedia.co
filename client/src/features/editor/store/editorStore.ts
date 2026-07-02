// ============================================================
// PrintCraft Studio — Editor Store (Zustand)
// Core state management for the canvas editor
// ============================================================

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { v4 as uuid } from 'uuid';
import type {
  CanvasObject, Page, PageBackground, TextObject, ImageObject,
  ShapeObject, QRCodeObject, BarcodeObject, ShapeType, GroupObject,
  BlendMode, ShadowConfig, StrokeConfig, GradientFill,
} from '@shared/types/design.types';

// ============================================================
// Default Factories
// ============================================================

const defaultShadow: ShadowConfig = { enabled: false, color: 'rgba(0,0,0,0.3)', blur: 10, offsetX: 4, offsetY: 4 };
const defaultStroke: StrokeConfig = { enabled: false, color: '#000000', width: 1 };

export function createTextObject(overrides?: Partial<TextObject>): TextObject {
  return {
    id: uuid(), type: 'text', name: 'Text',
    x: 100, y: 100, width: 200, height: 40,
    rotation: 0, scaleX: 1, scaleY: 1, opacity: 1,
    visible: true, locked: false, blendMode: 'normal',
    shadow: { ...defaultShadow }, stroke: { ...defaultStroke },
    text: 'Your text here', fontFamily: 'Inter', fontSize: 24,
    fontWeight: 400, fontStyle: 'normal', textDecoration: 'none',
    textTransform: 'none', textAlign: 'left', lineHeight: 1.4,
    letterSpacing: 0, fill: '#1a1a1a', padding: 8,
    ...overrides,
  };
}

export function createImageObject(src: string, overrides?: Partial<ImageObject>): ImageObject {
  return {
    id: uuid(), type: 'image', name: 'Image',
    x: 100, y: 100, width: 300, height: 200,
    rotation: 0, scaleX: 1, scaleY: 1, opacity: 1,
    visible: true, locked: false, blendMode: 'normal',
    shadow: { ...defaultShadow }, stroke: { ...defaultStroke },
    src, originalSrc: src, flipX: false, flipY: false,
    brightness: 0, contrast: 0, saturation: 0, hue: 0, blur: 0,
    ...overrides,
  };
}

export function createShapeObject(shapeType: ShapeType, overrides?: Partial<ShapeObject>): ShapeObject {
  const base: ShapeObject = {
    id: uuid(), type: 'shape', name: shapeType.charAt(0).toUpperCase() + shapeType.slice(1),
    x: 100, y: 100, width: 120, height: 120,
    rotation: 0, scaleX: 1, scaleY: 1, opacity: 1,
    visible: true, locked: false, blendMode: 'normal',
    shadow: { ...defaultShadow }, stroke: { ...defaultStroke },
    shapeType, fill: '#6366F1', cornerRadius: 0,
    ...overrides,
  };
  if (shapeType === 'star') {
    base.numPoints = 5;
    base.innerRadius = 30;
    base.outerRadius = 60;
  }
  if (shapeType === 'polygon') {
    base.sides = 6;
  }
  return base;
}

export function createQRCodeObject(data: string, overrides?: Partial<QRCodeObject>): QRCodeObject {
  return {
    id: uuid(), type: 'qrcode', name: 'QR Code',
    x: 100, y: 100, width: 150, height: 150,
    rotation: 0, scaleX: 1, scaleY: 1, opacity: 1,
    visible: true, locked: false, blendMode: 'normal',
    shadow: { ...defaultShadow }, stroke: { ...defaultStroke },
    data, fgColor: '#000000', bgColor: '#FFFFFF',
    includeMargin: true, level: 'M',
    ...overrides,
  };
}

export function createBarcodeObject(data: string, overrides?: Partial<BarcodeObject>): BarcodeObject {
  return {
    id: uuid(), type: 'barcode', name: 'Barcode',
    x: 100, y: 100, width: 200, height: 80,
    rotation: 0, scaleX: 1, scaleY: 1, opacity: 1,
    visible: true, locked: false, blendMode: 'normal',
    shadow: { ...defaultShadow }, stroke: { ...defaultStroke },
    data, format: 'CODE128', lineColor: '#000000',
    background: '#FFFFFF', displayValue: true, fontSize: 14,
    ...overrides,
  };
}

function createPage(width: number, height: number, name = 'Page 1'): Page {
  return {
    id: uuid(), name, objects: [],
    background: { type: 'color', color: '#FFFFFF' },
    width, height,
  };
}

// ============================================================
// Store Types
// ============================================================

export interface EditorState {
  // Project
  projectId: string | null;
  projectName: string;
  productType: string;
  productSizeId: string;

  // Pages
  pages: Page[];
  activePageIndex: number;
  activePage: Page;

  // Selection
  selectedIds: string[];
  hoveredId: string | null;

  // Clipboard
  clipboard: CanvasObject[];

  // DPI
  dpi: number;

  // Actions — Pages
  addPage: () => void;
  removePage: (index: number) => void;
  setActivePage: (index: number) => void;
  renamePage: (index: number, name: string) => void;
  setPageBackground: (index: number, bg: PageBackground) => void;

  // Actions — Objects
  addObject: (obj: CanvasObject) => void;
  updateObject: (id: string, updates: Partial<CanvasObject>) => void;
  removeObject: (id: string) => void;
  removeSelectedObjects: () => void;
  duplicateObject: (id: string) => void;
  duplicateSelectedObjects: () => void;

  // Actions — Selection
  setSelectedIds: (ids: string[]) => void;
  selectAll: () => void;
  clearSelection: () => void;
  setHoveredId: (id: string | null) => void;

  // Actions — Clipboard
  copySelected: () => void;
  cutSelected: () => void;
  paste: () => void;

  // Actions — Ordering
  bringForward: (id: string) => void;
  sendBackward: (id: string) => void;
  bringToFront: (id: string) => void;
  sendToBack: (id: string) => void;

  // Actions — Alignment
  alignObjects: (alignment: 'left' | 'right' | 'center' | 'top' | 'bottom' | 'middle') => void;
  distributeObjects: (direction: 'horizontal' | 'vertical') => void;

  // Actions — Grouping
  groupSelected: () => void;
  ungroupSelected: () => void;

  // Actions — Transform
  flipHorizontal: (id: string) => void;
  flipVertical: (id: string) => void;

  // Actions — Lock
  toggleLock: (id: string) => void;
  toggleVisibility: (id: string) => void;

  // Actions — Layer reorder
  reorderObject: (id: string, newIndex: number) => void;

  // Actions — Project
  setProjectName: (name: string) => void;
  loadDesign: (pages: Page[], productType: string, productSizeId: string) => void;
  resetEditor: () => void;

  // Helpers
  getObject: (id: string) => CanvasObject | undefined;
  getSelectedObjects: () => CanvasObject[];
}

// ============================================================
// Default Design — Business Card
// ============================================================

const defaultWidth = 1050; // 3.5" at 300dpi
const defaultHeight = 600; // 2" at 300dpi

const initialPages: Page[] = [
  createPage(defaultWidth, defaultHeight, 'Front'),
  createPage(defaultWidth, defaultHeight, 'Back'),
];

// ============================================================
// Store
// ============================================================

export const useEditorStore = create<EditorState>()(
  immer((set, get) => ({
    projectId: null,
    projectName: 'Untitled Design',
    productType: 'business-card',
    productSizeId: 'bc-standard',
    pages: initialPages,
    activePageIndex: 0,
    activePage: initialPages[0],
    selectedIds: [],
    hoveredId: null,
    clipboard: [],
    dpi: 300,

    // ---- Pages ----
    addPage: () => set(state => {
      const p = createPage(state.activePage.width, state.activePage.height, `Page ${state.pages.length + 1}`);
      state.pages.push(p);
    }),
    removePage: (index) => set(state => {
      if (state.pages.length <= 1) return;
      state.pages.splice(index, 1);
      if (state.activePageIndex >= state.pages.length) {
        state.activePageIndex = state.pages.length - 1;
      }
      state.activePage = state.pages[state.activePageIndex];
      state.selectedIds = [];
    }),
    setActivePage: (index) => set(state => {
      state.activePageIndex = index;
      state.activePage = state.pages[index];
      state.selectedIds = [];
    }),
    renamePage: (index, name) => set(state => {
      state.pages[index].name = name;
    }),
    setPageBackground: (index, bg) => set(state => {
      state.pages[index].background = bg;
      if (index === state.activePageIndex) {
        state.activePage = state.pages[index];
      }
    }),

    // ---- Objects ----
    addObject: (obj) => set(state => {
      state.pages[state.activePageIndex].objects.push(obj as any);
      state.activePage = state.pages[state.activePageIndex];
      state.selectedIds = [obj.id];
    }),
    updateObject: (id, updates) => set(state => {
      const page = state.pages[state.activePageIndex];
      const idx = page.objects.findIndex(o => o.id === id);
      if (idx !== -1) {
        Object.assign(page.objects[idx], updates);
        state.activePage = state.pages[state.activePageIndex];
      }
    }),
    removeObject: (id) => set(state => {
      const page = state.pages[state.activePageIndex];
      page.objects = page.objects.filter(o => o.id !== id);
      state.activePage = state.pages[state.activePageIndex];
      state.selectedIds = state.selectedIds.filter(sid => sid !== id);
    }),
    removeSelectedObjects: () => set(state => {
      const page = state.pages[state.activePageIndex];
      page.objects = page.objects.filter(o => !state.selectedIds.includes(o.id) || o.locked);
      state.activePage = state.pages[state.activePageIndex];
      state.selectedIds = [];
    }),
    duplicateObject: (id) => set(state => {
      const page = state.pages[state.activePageIndex];
      const obj = page.objects.find(o => o.id === id);
      if (obj) {
        const dup = JSON.parse(JSON.stringify(obj));
        dup.id = uuid();
        dup.name = dup.name + ' Copy';
        dup.x += 20;
        dup.y += 20;
        page.objects.push(dup);
        state.activePage = state.pages[state.activePageIndex];
        state.selectedIds = [dup.id];
      }
    }),
    duplicateSelectedObjects: () => {
      const ids = get().selectedIds;
      ids.forEach(id => get().duplicateObject(id));
    },

    // ---- Selection ----
    setSelectedIds: (ids) => set(state => { state.selectedIds = ids; }),
    selectAll: () => set(state => {
      state.selectedIds = state.activePage.objects.filter(o => !o.locked).map(o => o.id);
    }),
    clearSelection: () => set(state => { state.selectedIds = []; }),
    setHoveredId: (id) => set(state => { state.hoveredId = id; }),

    // ---- Clipboard ----
    copySelected: () => set(state => {
      const objs = state.activePage.objects.filter(o => state.selectedIds.includes(o.id));
      state.clipboard = JSON.parse(JSON.stringify(objs));
    }),
    cutSelected: () => {
      get().copySelected();
      get().removeSelectedObjects();
    },
    paste: () => set(state => {
      const page = state.pages[state.activePageIndex];
      const newIds: string[] = [];
      state.clipboard.forEach(obj => {
        const dup = JSON.parse(JSON.stringify(obj));
        dup.id = uuid();
        dup.x += 20;
        dup.y += 20;
        page.objects.push(dup);
        newIds.push(dup.id);
      });
      state.activePage = state.pages[state.activePageIndex];
      state.selectedIds = newIds;
    }),

    // ---- Ordering ----
    bringForward: (id) => set(state => {
      const page = state.pages[state.activePageIndex];
      const idx = page.objects.findIndex(o => o.id === id);
      if (idx < page.objects.length - 1) {
        [page.objects[idx], page.objects[idx + 1]] = [page.objects[idx + 1], page.objects[idx]];
        state.activePage = state.pages[state.activePageIndex];
      }
    }),
    sendBackward: (id) => set(state => {
      const page = state.pages[state.activePageIndex];
      const idx = page.objects.findIndex(o => o.id === id);
      if (idx > 0) {
        [page.objects[idx], page.objects[idx - 1]] = [page.objects[idx - 1], page.objects[idx]];
        state.activePage = state.pages[state.activePageIndex];
      }
    }),
    bringToFront: (id) => set(state => {
      const page = state.pages[state.activePageIndex];
      const idx = page.objects.findIndex(o => o.id === id);
      if (idx !== -1) {
        const [obj] = page.objects.splice(idx, 1);
        page.objects.push(obj);
        state.activePage = state.pages[state.activePageIndex];
      }
    }),
    sendToBack: (id) => set(state => {
      const page = state.pages[state.activePageIndex];
      const idx = page.objects.findIndex(o => o.id === id);
      if (idx !== -1) {
        const [obj] = page.objects.splice(idx, 1);
        page.objects.unshift(obj);
        state.activePage = state.pages[state.activePageIndex];
      }
    }),

    // ---- Alignment ----
    alignObjects: (alignment) => set(state => {
      const page = state.pages[state.activePageIndex];
      const selected = page.objects.filter(o => state.selectedIds.includes(o.id));
      if (selected.length === 0) return;

      if (selected.length === 1) {
        const obj = selected[0];
        switch (alignment) {
          case 'left': obj.x = 0; break;
          case 'right': obj.x = page.width - obj.width * obj.scaleX; break;
          case 'center': obj.x = (page.width - obj.width * obj.scaleX) / 2; break;
          case 'top': obj.y = 0; break;
          case 'bottom': obj.y = page.height - obj.height * obj.scaleY; break;
          case 'middle': obj.y = (page.height - obj.height * obj.scaleY) / 2; break;
        }
      } else {
        const bounds = selected.reduce((acc, o) => ({
          minX: Math.min(acc.minX, o.x),
          maxX: Math.max(acc.maxX, o.x + o.width * o.scaleX),
          minY: Math.min(acc.minY, o.y),
          maxY: Math.max(acc.maxY, o.y + o.height * o.scaleY),
        }), { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity });

        selected.forEach(obj => {
          switch (alignment) {
            case 'left': obj.x = bounds.minX; break;
            case 'right': obj.x = bounds.maxX - obj.width * obj.scaleX; break;
            case 'center': obj.x = bounds.minX + (bounds.maxX - bounds.minX) / 2 - (obj.width * obj.scaleX) / 2; break;
            case 'top': obj.y = bounds.minY; break;
            case 'bottom': obj.y = bounds.maxY - obj.height * obj.scaleY; break;
            case 'middle': obj.y = bounds.minY + (bounds.maxY - bounds.minY) / 2 - (obj.height * obj.scaleY) / 2; break;
          }
        });
      }
      state.activePage = state.pages[state.activePageIndex];
    }),
    distributeObjects: (direction) => set(state => {
      const page = state.pages[state.activePageIndex];
      const selected = page.objects.filter(o => state.selectedIds.includes(o.id));
      if (selected.length < 3) return;

      if (direction === 'horizontal') {
        selected.sort((a, b) => a.x - b.x);
        const first = selected[0].x;
        const last = selected[selected.length - 1].x + selected[selected.length - 1].width * selected[selected.length - 1].scaleX;
        const totalWidth = selected.reduce((acc, o) => acc + o.width * o.scaleX, 0);
        const gap = (last - first - totalWidth) / (selected.length - 1);
        let currentX = first;
        selected.forEach(obj => {
          obj.x = currentX;
          currentX += obj.width * obj.scaleX + gap;
        });
      } else {
        selected.sort((a, b) => a.y - b.y);
        const first = selected[0].y;
        const last = selected[selected.length - 1].y + selected[selected.length - 1].height * selected[selected.length - 1].scaleY;
        const totalHeight = selected.reduce((acc, o) => acc + o.height * o.scaleY, 0);
        const gap = (last - first - totalHeight) / (selected.length - 1);
        let currentY = first;
        selected.forEach(obj => {
          obj.y = currentY;
          currentY += obj.height * obj.scaleY + gap;
        });
      }
      state.activePage = state.pages[state.activePageIndex];
    }),

    // ---- Grouping ----
    groupSelected: () => set(state => {
      const page = state.pages[state.activePageIndex];
      const selected = page.objects.filter(o => state.selectedIds.includes(o.id));
      if (selected.length < 2) return;

      const minX = Math.min(...selected.map(o => o.x));
      const minY = Math.min(...selected.map(o => o.y));

      const children = selected.map(o => ({
        ...o,
        x: o.x - minX,
        y: o.y - minY,
      }));

      const group: GroupObject = {
        id: uuid(), type: 'group', name: 'Group',
        x: minX, y: minY,
        width: Math.max(...selected.map(o => o.x + o.width * o.scaleX)) - minX,
        height: Math.max(...selected.map(o => o.y + o.height * o.scaleY)) - minY,
        rotation: 0, scaleX: 1, scaleY: 1, opacity: 1,
        visible: true, locked: false, blendMode: 'normal',
        shadow: { ...defaultShadow }, stroke: { ...defaultStroke },
        children: children as CanvasObject[],
      };

      page.objects = page.objects.filter(o => !state.selectedIds.includes(o.id));
      page.objects.push(group as any);
      state.activePage = state.pages[state.activePageIndex];
      state.selectedIds = [group.id];
    }),
    ungroupSelected: () => set(state => {
      const page = state.pages[state.activePageIndex];
      const groups = page.objects.filter(
        o => state.selectedIds.includes(o.id) && o.type === 'group'
      ) as GroupObject[];

      if (groups.length === 0) return;

      const newIds: string[] = [];
      groups.forEach(group => {
        page.objects = page.objects.filter(o => o.id !== group.id);
        group.children.forEach(child => {
          const restored = {
            ...child,
            x: child.x + group.x,
            y: child.y + group.y,
          };
          page.objects.push(restored as any);
          newIds.push(restored.id);
        });
      });

      state.activePage = state.pages[state.activePageIndex];
      state.selectedIds = newIds;
    }),

    // ---- Transform ----
    flipHorizontal: (id) => set(state => {
      const page = state.pages[state.activePageIndex];
      const obj = page.objects.find(o => o.id === id);
      if (obj) {
        obj.scaleX = obj.scaleX * -1;
        state.activePage = state.pages[state.activePageIndex];
      }
    }),
    flipVertical: (id) => set(state => {
      const page = state.pages[state.activePageIndex];
      const obj = page.objects.find(o => o.id === id);
      if (obj) {
        obj.scaleY = obj.scaleY * -1;
        state.activePage = state.pages[state.activePageIndex];
      }
    }),

    // ---- Lock / Visibility ----
    toggleLock: (id) => set(state => {
      const page = state.pages[state.activePageIndex];
      const obj = page.objects.find(o => o.id === id);
      if (obj) {
        obj.locked = !obj.locked;
        state.activePage = state.pages[state.activePageIndex];
      }
    }),
    toggleVisibility: (id) => set(state => {
      const page = state.pages[state.activePageIndex];
      const obj = page.objects.find(o => o.id === id);
      if (obj) {
        obj.visible = !obj.visible;
        state.activePage = state.pages[state.activePageIndex];
      }
    }),

    // ---- Reorder ----
    reorderObject: (id, newIndex) => set(state => {
      const page = state.pages[state.activePageIndex];
      const idx = page.objects.findIndex(o => o.id === id);
      if (idx === -1 || idx === newIndex) return;
      const [obj] = page.objects.splice(idx, 1);
      page.objects.splice(newIndex, 0, obj);
      state.activePage = state.pages[state.activePageIndex];
    }),

    // ---- Project ----
    setProjectName: (name) => set(state => { state.projectName = name; }),
    loadDesign: (pages, productType, productSizeId) => set(state => {
      state.pages = pages;
      state.activePageIndex = 0;
      state.activePage = pages[0];
      state.productType = productType;
      state.productSizeId = productSizeId;
      state.selectedIds = [];
    }),
    resetEditor: () => set(state => {
      state.pages = [createPage(defaultWidth, defaultHeight, 'Front'), createPage(defaultWidth, defaultHeight, 'Back')];
      state.activePageIndex = 0;
      state.activePage = state.pages[0];
      state.selectedIds = [];
      state.clipboard = [];
      state.projectName = 'Untitled Design';
    }),

    // ---- Helpers ----
    getObject: (id) => {
      return get().activePage.objects.find(o => o.id === id);
    },
    getSelectedObjects: () => {
      const state = get();
      return state.activePage.objects.filter(o => state.selectedIds.includes(o.id));
    },
  }))
);
