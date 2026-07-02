// ============================================================
// PrintCraft Studio — Barcode Panel
// Generate barcodes in multiple formats
// ============================================================

import { useState } from 'react';
import { Barcode as BarcodeIcon } from 'lucide-react';
import { useEditorStore, createBarcodeObject } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';

const BARCODE_FORMATS = [
  { id: 'CODE128', name: 'Code 128', description: 'General purpose', placeholder: 'ABC-12345' },
  { id: 'CODE39', name: 'Code 39', description: 'Alphanumeric', placeholder: 'HELLO2024' },
  { id: 'EAN13', name: 'EAN-13', description: 'European Article', placeholder: '5901234123457' },
  { id: 'EAN8', name: 'EAN-8', description: 'Short EAN', placeholder: '96385074' },
  { id: 'UPC', name: 'UPC-A', description: 'US Products', placeholder: '123456789012' },
  { id: 'ITF14', name: 'ITF-14', description: 'Shipping', placeholder: '98249880215005' },
] as const;

export function BarcodePanel() {
  const [data, setData] = useState('123456789');
  const [format, setFormat] = useState<typeof BARCODE_FORMATS[number]['id']>('CODE128');
  const [showValue, setShowValue] = useState(true);

  const addObject = useEditorStore(s => s.addObject);
  const pushState = useHistoryStore(s => s.pushState);

  const generate = () => {
    if (!data.trim()) return;
    pushState();
    addObject(createBarcodeObject(data.trim(), {
      format: format as any,
      displayValue: showValue,
      width: 240,
      height: 100,
      x: 200,
      y: 200,
    }));
  };

  const selectedFormat = BARCODE_FORMATS.find(f => f.id === format)!;

  return (
    <div className="p-3">
      <h3 className="text-sm font-semibold text-surface-800 mb-3">Barcode</h3>

      {/* Format Selection */}
      <div className="mb-3">
        <label className="panel-section-title">Format</label>
        <div className="space-y-1">
          {BARCODE_FORMATS.map(f => (
            <button
              key={f.id}
              onClick={() => { setFormat(f.id); setData(f.placeholder); }}
              className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center justify-between ${
                format === f.id
                  ? 'bg-brand-50 border border-brand-200 text-brand-700'
                  : 'hover:bg-surface-50 border border-transparent text-surface-600'
              }`}
            >
              <div>
                <div className="text-xs font-medium">{f.name}</div>
                <div className="text-[10px] text-surface-400">{f.description}</div>
              </div>
              {format === f.id && (
                <div className="w-2 h-2 rounded-full bg-brand-500" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Data Input */}
      <div className="mb-3">
        <label className="panel-section-title">Data</label>
        <input
          type="text"
          value={data}
          onChange={(e) => setData(e.target.value)}
          placeholder={selectedFormat.placeholder}
          className="w-full px-3 py-2 text-xs font-mono bg-surface-50 border border-surface-200
            rounded-lg outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
        />
      </div>

      {/* Show Value */}
      <label className="flex items-center gap-2 mb-4 cursor-pointer">
        <input
          type="checkbox"
          checked={showValue}
          onChange={(e) => setShowValue(e.target.checked)}
          className="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500"
        />
        <span className="text-xs text-surface-600">Show value text</span>
      </label>

      {/* Generate Button */}
      <button
        onClick={generate}
        disabled={!data.trim()}
        className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-white
          bg-brand-600 hover:bg-brand-700 disabled:bg-surface-300 disabled:cursor-not-allowed
          rounded-xl shadow-sm transition-colors"
      >
        <BarcodeIcon size={16} />
        Generate Barcode
      </button>
    </div>
  );
}
