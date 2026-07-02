// ============================================================
// PrintCraft Studio — AI Design Panel
// AI-powered design generation features
// ============================================================

import { useState } from 'react';
import { Sparkles, Wand2, ImageIcon, Type, Palette, LayoutGrid, Loader2 } from 'lucide-react';

const AI_FEATURES = [
  { id: 'generate-design', icon: Sparkles, label: 'Generate Design', description: 'Create a complete design from a prompt' },
  { id: 'generate-bg', icon: ImageIcon, label: 'Generate Background', description: 'AI-powered background generation' },
  { id: 'generate-copy', icon: Type, label: 'Generate Copy', description: 'Headlines, taglines, body text' },
  { id: 'color-palette', icon: Palette, label: 'AI Color Palette', description: 'Generate harmonious color schemes' },
  { id: 'layout-suggest', icon: LayoutGrid, label: 'Layout Suggestions', description: 'Smart layout recommendations' },
  { id: 'magic-resize', icon: Wand2, label: 'Magic Resize', description: 'Adapt design to any format' },
];

export function AIDesignPanel() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setLoading(true);
    // Simulated AI generation
    setTimeout(() => {
      setLoading(false);
      setActiveFeature(null);
    }, 2000);
  };

  return (
    <div className="p-3">
      <h3 className="text-sm font-semibold text-surface-800 mb-1">AI Design</h3>
      <p className="text-[10px] text-surface-400 mb-4">Supercharge your designs with AI</p>

      {/* AI Prompt Input */}
      <div className="mb-4">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the design you want to create..."
            className="w-full px-3 py-2.5 pb-10 text-xs bg-surface-50 border border-surface-200
              rounded-xl outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400
              resize-none h-24 transition-all"
          />
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || loading}
            className="absolute bottom-2 right-2 flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium
              text-white bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-700 hover:to-purple-700
              disabled:from-surface-300 disabled:to-surface-300
              rounded-lg shadow-sm transition-all"
          >
            {loading ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
            Generate
          </button>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="space-y-2">
        {AI_FEATURES.map(({ id, icon: Icon, label, description }) => (
          <button
            key={id}
            onClick={() => setActiveFeature(activeFeature === id ? null : id)}
            className={`w-full text-left px-3 py-3 rounded-xl border transition-all group ${
              activeFeature === id
                ? 'border-brand-200 bg-brand-50/50'
                : 'border-surface-200 hover:border-brand-200 hover:bg-surface-50'
            }`}
          >
            <div className="flex items-start gap-2.5">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                activeFeature === id
                  ? 'bg-gradient-to-br from-brand-500 to-purple-500'
                  : 'bg-surface-100 group-hover:bg-brand-100'
              }`}>
                <Icon size={16} className={activeFeature === id ? 'text-white' : 'text-surface-500 group-hover:text-brand-600'} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-surface-800">{label}</div>
                <div className="text-[10px] text-surface-400 mt-0.5">{description}</div>
              </div>
            </div>

            {activeFeature === id && (
              <div className="mt-3 pt-3 border-t border-brand-100">
                <p className="text-[10px] text-surface-500 mb-2">
                  This feature requires an AI API key. Configure in settings to enable.
                </p>
                <div className="flex gap-2">
                  <button className="flex-1 py-1.5 text-[11px] font-medium text-brand-600 bg-brand-50
                    hover:bg-brand-100 rounded-lg transition-colors">
                    Configure
                  </button>
                  <button className="px-3 py-1.5 text-[11px] text-surface-400 hover:bg-surface-100 rounded-lg transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
