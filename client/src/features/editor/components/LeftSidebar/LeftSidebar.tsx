// ============================================================
// PrintCraft Studio — Left Sidebar
// Tab-based panel switcher with icon rail + panel content
// ============================================================

import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutTemplate, Upload, Type, Square, Image, Palette,
  Camera, QrCode, Barcode, Layers, Paintbrush, Sparkles,
  Shapes, FolderHeart, Sticker
} from 'lucide-react';
import { useUIStore, type LeftPanelTab } from '../../store/uiStore';
import { TemplatesPanel } from './TemplatesPanel';
import { UploadsPanel } from './UploadsPanel';
import { TextPanel } from './TextPanel';
import { ShapesPanel } from './ShapesPanel';
import { IconsPanel } from './IconsPanel';
import { BackgroundPanel } from './BackgroundPanel';
import { PhotosPanel } from './PhotosPanel';
import { QRCodePanel } from './QRCodePanel';
import { BarcodePanel } from './BarcodePanel';
import { LayersPanel } from './LayersPanel';
import { BrandKitPanel } from './BrandKitPanel';
import { AIDesignPanel } from './AIDesignPanel';

const TABS: { id: LeftPanelTab; icon: React.ElementType; label: string }[] = [
  { id: 'templates', icon: LayoutTemplate, label: 'Templates' },
  { id: 'uploads', icon: Upload, label: 'Uploads' },
  { id: 'text', icon: Type, label: 'Text' },
  { id: 'shapes', icon: Shapes, label: 'Shapes' },
  { id: 'icons', icon: Sticker, label: 'Icons' },
  { id: 'photos', icon: Camera, label: 'Photos' },
  { id: 'background', icon: Palette, label: 'Background' },
  { id: 'qrcode', icon: QrCode, label: 'QR Code' },
  { id: 'barcode', icon: Barcode, label: 'Barcode' },
  { id: 'layers', icon: Layers, label: 'Layers' },
  { id: 'brand-kit', icon: Paintbrush, label: 'Brand Kit' },
  { id: 'ai-design', icon: Sparkles, label: 'AI Design' },
];

const PANEL_MAP: Record<LeftPanelTab, React.ComponentType> = {
  'templates': TemplatesPanel,
  'uploads': UploadsPanel,
  'text': TextPanel,
  'shapes': ShapesPanel,
  'icons': IconsPanel,
  'photos': PhotosPanel,
  'background': BackgroundPanel,
  'qrcode': QRCodePanel,
  'barcode': BarcodePanel,
  'layers': LayersPanel,
  'brand-kit': BrandKitPanel,
  'ai-design': AIDesignPanel,
  'cliparts': IconsPanel,
  'assets': PhotosPanel,
  'saved': TemplatesPanel,
};

export function LeftSidebar() {
  const activeTab = useUIStore(s => s.activeLeftTab);
  const setActiveTab = useUIStore(s => s.setActiveLeftTab);

  const PanelComponent = PANEL_MAP[activeTab] || TemplatesPanel;

  return (
    <div className="h-full flex bg-white border-r border-surface-200">
      {/* Icon Rail */}
      <div className="w-[60px] flex-shrink-0 flex flex-col items-center py-2 gap-0.5 bg-surface-50/50 border-r border-surface-100 overflow-y-auto">
        {TABS.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`
              w-11 h-11 flex flex-col items-center justify-center rounded-xl
              transition-all duration-150 group relative
              ${activeTab === id
                ? 'bg-brand-50 text-brand-600'
                : 'text-surface-400 hover:text-surface-600 hover:bg-surface-100'
              }
            `}
            title={label}
          >
            <Icon size={18} strokeWidth={activeTab === id ? 2 : 1.5} />
            <span className={`text-[9px] mt-0.5 font-medium leading-none ${
              activeTab === id ? 'text-brand-600' : 'text-surface-400 group-hover:text-surface-600'
            }`}>
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* Panel Content */}
      <div className="flex-1 w-[260px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.15 }}
            className="h-full overflow-y-auto"
          >
            <PanelComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
