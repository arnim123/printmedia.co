// ============================================================
// PrintCraft Studio — UI Store
// Manages all UI-level state: panels, zoom, tools, preferences
// ============================================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type LeftPanelTab =
  | 'templates' | 'uploads' | 'text' | 'shapes' | 'icons'
  | 'background' | 'photos' | 'qrcode' | 'barcode' | 'layers'
  | 'brand-kit' | 'ai-design' | 'cliparts' | 'assets' | 'saved';

export type RightPanelSection =
  | 'fill' | 'stroke' | 'typography' | 'transform'
  | 'shadow' | 'opacity' | 'alignment' | 'effects' | 'blend';

interface UIState {
  // Panels
  leftPanelOpen: boolean;
  rightPanelOpen: boolean;
  activeLeftTab: LeftPanelTab;
  expandedRightSections: RightPanelSection[];

  // Canvas
  zoom: number;
  panX: number;
  panY: number;
  showGrid: boolean;
  gridSize: number;
  snapEnabled: boolean;
  snapThreshold: number;
  showRulers: boolean;
  showSmartGuides: boolean;
  showBleed: boolean;
  showSafeArea: boolean;
  showCropMarks: boolean;

  // Tool
  activeTool: 'select' | 'text' | 'shape' | 'draw' | 'pan';

  // UI preferences
  theme: 'light' | 'dark';
  previewMode: boolean;

  // Context menu
  contextMenuVisible: boolean;
  contextMenuPosition: { x: number; y: number };

  // Actions
  setLeftPanelOpen: (open: boolean) => void;
  setRightPanelOpen: (open: boolean) => void;
  setActiveLeftTab: (tab: LeftPanelTab) => void;
  toggleRightSection: (section: RightPanelSection) => void;
  setZoom: (zoom: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  zoomToFit: () => void;
  zoomToActual: () => void;
  setPan: (x: number, y: number) => void;
  toggleGrid: () => void;
  toggleSnap: () => void;
  toggleRulers: () => void;
  toggleSmartGuides: () => void;
  toggleBleed: () => void;
  toggleSafeArea: () => void;
  toggleCropMarks: () => void;
  setActiveTool: (tool: 'select' | 'text' | 'shape' | 'draw' | 'pan') => void;
  setPreviewMode: (mode: boolean) => void;
  showContextMenu: (x: number, y: number) => void;
  hideContextMenu: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      leftPanelOpen: true,
      rightPanelOpen: true,
      activeLeftTab: 'templates',
      expandedRightSections: ['fill', 'transform', 'typography'],

      zoom: 1,
      panX: 0,
      panY: 0,
      showGrid: false,
      gridSize: 20,
      snapEnabled: true,
      snapThreshold: 5,
      showRulers: true,
      showSmartGuides: true,
      showBleed: true,
      showSafeArea: true,
      showCropMarks: false,

      activeTool: 'select',
      theme: 'light',
      previewMode: false,

      contextMenuVisible: false,
      contextMenuPosition: { x: 0, y: 0 },

      setLeftPanelOpen: (open) => set({ leftPanelOpen: open }),
      setRightPanelOpen: (open) => set({ rightPanelOpen: open }),
      setActiveLeftTab: (tab) => set({ activeLeftTab: tab, leftPanelOpen: true }),
      toggleRightSection: (section) => set(state => {
        const sections = state.expandedRightSections;
        if (sections.includes(section)) {
          return { expandedRightSections: sections.filter(s => s !== section) };
        }
        return { expandedRightSections: [...sections, section] };
      }),

      setZoom: (zoom) => set({ zoom: Math.max(0.1, Math.min(5, zoom)) }),
      zoomIn: () => set(state => ({ zoom: Math.min(5, state.zoom * 1.2) })),
      zoomOut: () => set(state => ({ zoom: Math.max(0.1, state.zoom / 1.2) })),
      zoomToFit: () => set({ zoom: 0.8, panX: 0, panY: 0 }),
      zoomToActual: () => set({ zoom: 1, panX: 0, panY: 0 }),
      setPan: (x, y) => set({ panX: x, panY: y }),

      toggleGrid: () => set(state => ({ showGrid: !state.showGrid })),
      toggleSnap: () => set(state => ({ snapEnabled: !state.snapEnabled })),
      toggleRulers: () => set(state => ({ showRulers: !state.showRulers })),
      toggleSmartGuides: () => set(state => ({ showSmartGuides: !state.showSmartGuides })),
      toggleBleed: () => set(state => ({ showBleed: !state.showBleed })),
      toggleSafeArea: () => set(state => ({ showSafeArea: !state.showSafeArea })),
      toggleCropMarks: () => set(state => ({ showCropMarks: !state.showCropMarks })),

      setActiveTool: (tool) => set({ activeTool: tool }),
      setPreviewMode: (mode) => set({ previewMode: mode }),
      showContextMenu: (x, y) => set({ contextMenuVisible: true, contextMenuPosition: { x, y } }),
      hideContextMenu: () => set({ contextMenuVisible: false }),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'printcraft-ui-prefs',
      partialize: (state) => ({
        theme: state.theme,
        showGrid: state.showGrid,
        snapEnabled: state.snapEnabled,
        showRulers: state.showRulers,
        showSmartGuides: state.showSmartGuides,
        showBleed: state.showBleed,
        showSafeArea: state.showSafeArea,
        gridSize: state.gridSize,
      }),
    }
  )
);
