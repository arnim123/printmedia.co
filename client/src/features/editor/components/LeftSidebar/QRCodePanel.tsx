// ============================================================
// PrintCraft Studio — QR Code Panel
// Generate and customize QR codes
// ============================================================

import { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { QrCode, Palette } from 'lucide-react';
import { useEditorStore, createQRCodeObject } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';

export function QRCodePanel() {
  const [data, setData] = useState('https://example.com');
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [level, setLevel] = useState<'L' | 'M' | 'Q' | 'H'>('M');
  const [showFgPicker, setShowFgPicker] = useState(false);
  const [showBgPicker, setShowBgPicker] = useState(false);

  const addObject = useEditorStore(s => s.addObject);
  const pushState = useHistoryStore(s => s.pushState);

  const generateQR = () => {
    if (!data.trim()) return;
    pushState();
    addObject(createQRCodeObject(data.trim(), {
      fgColor,
      bgColor,
      level,
      width: 180,
      height: 180,
      x: 200,
      y: 200,
    }));
  };

  return (
    <div className="p-3">
      <h3 className="text-sm font-semibold text-surface-800 mb-3">QR Code</h3>

      {/* Data Input */}
      <div className="mb-3">
        <label className="panel-section-title">Content</label>
        <textarea
          value={data}
          onChange={(e) => setData(e.target.value)}
          placeholder="Enter URL, text, or data..."
          className="w-full px-3 py-2 text-xs bg-surface-50 border border-surface-200
            rounded-lg outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400
            resize-none h-20 transition-all"
        />
      </div>

      {/* Colors */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="panel-section-title">Foreground</label>
          <button
            onClick={() => { setShowFgPicker(!showFgPicker); setShowBgPicker(false); }}
            className="w-full h-8 rounded-lg border border-surface-200 hover:border-brand-300 transition-colors"
            style={{ background: fgColor }}
          />
          {showFgPicker && (
            <div className="mt-2">
              <HexColorPicker color={fgColor} onChange={setFgColor} style={{ width: '100%', height: 120 }} />
            </div>
          )}
        </div>
        <div>
          <label className="panel-section-title">Background</label>
          <button
            onClick={() => { setShowBgPicker(!showBgPicker); setShowFgPicker(false); }}
            className="w-full h-8 rounded-lg border border-surface-200 hover:border-brand-300 transition-colors"
            style={{ background: bgColor }}
          />
          {showBgPicker && (
            <div className="mt-2">
              <HexColorPicker color={bgColor} onChange={setBgColor} style={{ width: '100%', height: 120 }} />
            </div>
          )}
        </div>
      </div>

      {/* Error Correction Level */}
      <div className="mb-4">
        <label className="panel-section-title">Error Correction</label>
        <div className="grid grid-cols-4 gap-1">
          {(['L', 'M', 'Q', 'H'] as const).map(l => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className={`py-1.5 text-xs font-medium rounded-lg transition-all ${
                level === l
                  ? 'bg-brand-500 text-white'
                  : 'bg-surface-100 text-surface-500 hover:bg-surface-200'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-surface-400 mt-1">
          L=7% M=15% Q=25% H=30% recovery
        </p>
      </div>

      {/* Generate Button */}
      <button
        onClick={generateQR}
        disabled={!data.trim()}
        className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-white
          bg-brand-600 hover:bg-brand-700 disabled:bg-surface-300 disabled:cursor-not-allowed
          rounded-xl shadow-sm transition-colors"
      >
        <QrCode size={16} />
        Generate QR Code
      </button>
    </div>
  );
}
