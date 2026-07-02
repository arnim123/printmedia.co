// ============================================================
// PrintCraft Studio — Right Sidebar (Properties Panel)
// Contextual property editing for selected objects
// ============================================================

import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Settings2, Sliders } from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';
import { useUIStore, type RightPanelSection } from '../../store/uiStore';
import { useHistoryStore } from '../../store/historyStore';
import { FillPanel } from './FillPanel';
import { StrokePanel } from './StrokePanel';
import { TypographyPanel } from './TypographyPanel';
import { TransformPanel } from './TransformPanel';
import { ShadowPanel } from './ShadowPanel';
import { OpacityPanel } from './OpacityPanel';
import { AlignmentPanel } from './AlignmentPanel';
import { EffectsPanel } from './EffectsPanel';
import type { CanvasObject } from '@shared/types/design.types';

function Section({ id, title, children }: { id: RightPanelSection; title: string; children: React.ReactNode }) {
  const expanded = useUIStore(s => s.expandedRightSections.includes(id));
  const toggle = useUIStore(s => s.toggleRightSection);

  return (
    <div className="border-b border-surface-100">
      <button
        onClick={() => toggle(id)}
        className="w-full flex items-center justify-between px-3 py-2.5 hover:bg-surface-50 transition-colors"
      >
        <span className="text-[11px] font-semibold uppercase tracking-wider text-surface-500">
          {title}
        </span>
        <ChevronDown
          size={14}
          className={`text-surface-400 transition-transform duration-200 ${expanded ? '' : '-rotate-90'}`}
        />
      </button>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-3">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function RightSidebar() {
  const selectedIds = useEditorStore(s => s.selectedIds);
  const activePage = useEditorStore(s => s.activePage);
  const updateObject = useEditorStore(s => s.updateObject);
  const pushState = useHistoryStore(s => s.pushState);

  const selectedObjects = activePage.objects.filter(o => selectedIds.includes(o.id));
  const selectedObj = selectedObjects.length === 1 ? selectedObjects[0] : null;

  const handleUpdate = (updates: Partial<CanvasObject>) => {
    if (!selectedObj) return;
    pushState();
    updateObject(selectedObj.id, updates);
  };

  return (
    <div className="h-full bg-white border-l border-surface-200 overflow-y-auto w-[280px]">
      {/* Header */}
      <div className="px-3 py-3 border-b border-surface-100 flex items-center gap-2">
        <Sliders size={14} className="text-surface-400" />
        <span className="text-xs font-semibold text-surface-700">
          {selectedObj ? selectedObj.name : selectedObjects.length > 1 ? `${selectedObjects.length} objects` : 'Properties'}
        </span>
        {selectedObj && (
          <span className="text-[10px] text-surface-400 bg-surface-100 px-1.5 py-0.5 rounded capitalize">
            {selectedObj.type}
          </span>
        )}
      </div>

      {!selectedObj && selectedObjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[300px] text-center px-6">
          <Settings2 size={32} className="text-surface-200 mb-3" />
          <p className="text-xs font-medium text-surface-400 mb-1">No selection</p>
          <p className="text-[10px] text-surface-300">Select an object on canvas to edit its properties</p>
        </div>
      ) : (
        <div>
          {/* Transform — always visible */}
          <Section id="transform" title="Transform">
            <TransformPanel obj={selectedObj} onUpdate={handleUpdate} />
          </Section>

          {/* Fill — for text and shapes */}
          {selectedObj && (selectedObj.type === 'text' || selectedObj.type === 'shape') && (
            <Section id="fill" title="Fill">
              <FillPanel obj={selectedObj} onUpdate={handleUpdate} />
            </Section>
          )}

          {/* Stroke */}
          {selectedObj && (
            <Section id="stroke" title="Stroke">
              <StrokePanel obj={selectedObj} onUpdate={handleUpdate} />
            </Section>
          )}

          {/* Typography — text only */}
          {selectedObj?.type === 'text' && (
            <Section id="typography" title="Typography">
              <TypographyPanel obj={selectedObj as any} onUpdate={handleUpdate} />
            </Section>
          )}

          {/* Opacity */}
          {selectedObj && (
            <Section id="opacity" title="Opacity & Blend">
              <OpacityPanel obj={selectedObj} onUpdate={handleUpdate} />
            </Section>
          )}

          {/* Shadow */}
          {selectedObj && (
            <Section id="shadow" title="Shadow">
              <ShadowPanel obj={selectedObj} onUpdate={handleUpdate} />
            </Section>
          )}

          {/* Alignment */}
          <Section id="alignment" title="Alignment">
            <AlignmentPanel />
          </Section>

          {/* Effects — images */}
          {selectedObj?.type === 'image' && (
            <Section id="effects" title="Image Effects">
              <EffectsPanel obj={selectedObj as any} onUpdate={handleUpdate} />
            </Section>
          )}
        </div>
      )}
    </div>
  );
}
