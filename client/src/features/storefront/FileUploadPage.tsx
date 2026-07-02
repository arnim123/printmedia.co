// ============================================================
// PrintCraft Platform — File Upload Page
// ============================================================

import { useState, useCallback } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload, FileText, Image, ChevronRight, CheckCircle2, AlertCircle,
  X, ArrowRight, Info, File, Trash2, Palette, ShoppingCart,
} from 'lucide-react';
import { PaperSelectModal } from '@/components/PaperSelectModal';

interface UploadedFileInfo {
  id: string;
  name: string;
  size: string;
  type: string;
  status: 'uploading' | 'validating' | 'valid' | 'warning' | 'error';
  progress: number;
  issues?: string[];
}

const SUPPORTED_FORMATS = [
  { ext: 'PDF', desc: 'Adobe PDF', icon: FileText, recommended: true },
  { ext: 'AI', desc: 'Adobe Illustrator', icon: File, recommended: true },
  { ext: 'PSD', desc: 'Adobe Photoshop', icon: File, recommended: false },
  { ext: 'PNG', desc: 'PNG Image', icon: Image, recommended: false },
  { ext: 'JPG', desc: 'JPEG Image', icon: Image, recommended: false },
  { ext: 'SVG', desc: 'SVG Vector', icon: File, recommended: false },
  { ext: 'EPS', desc: 'Encapsulated PS', icon: File, recommended: false },
  { ext: 'TIFF', desc: 'TIFF Image', icon: Image, recommended: false },
];

const FILE_GUIDELINES = [
  'Minimum resolution: 300 DPI for print quality',
  'Color mode: CMYK recommended (RGB accepted)',
  'Include 3mm bleed on all edges',
  'Embed all fonts or convert to outlines',
  'Maximum file size: 100MB',
  'Flatten all layers for best results',
];

export function FileUploadPage() {
  const [searchParams] = useSearchParams();
  const productSlug = searchParams.get('product') || '';
  const navigate = useNavigate();
  const [files, setFiles] = useState<UploadedFileInfo[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const simulateUpload = useCallback((fileName: string, fileSize: number) => {
    const id = Math.random().toString(36).substring(2, 8);
    const sizeStr = fileSize > 1024 * 1024 ? `${(fileSize / (1024 * 1024)).toFixed(1)} MB` : `${(fileSize / 1024).toFixed(0)} KB`;
    const ext = fileName.split('.').pop()?.toUpperCase() || 'FILE';
    
    const newFile: UploadedFileInfo = {
      id, name: fileName, size: sizeStr, type: ext,
      status: 'uploading', progress: 0,
    };
    setFiles(prev => [...prev, newFile]);

    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30 + 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setFiles(prev => prev.map(f => f.id === id ? { ...f, progress: 100, status: 'validating' } : f));
        
        // Simulate validation
        setTimeout(() => {
          const hasWarning = Math.random() > 0.6;
          setFiles(prev => prev.map(f => f.id === id ? {
            ...f,
            status: hasWarning ? 'warning' : 'valid',
            issues: hasWarning ? ['Resolution is 150 DPI — recommend 300 DPI for best quality', 'Color mode is RGB — will be converted to CMYK'] : [],
          } : f));
        }, 1500);
      } else {
        setFiles(prev => prev.map(f => f.id === id ? { ...f, progress } : f));
      }
    }, 300);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    droppedFiles.forEach(f => simulateUpload(f.name, f.size));
  }, [simulateUpload]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    selectedFiles.forEach(f => simulateUpload(f.name, f.size));
    e.target.value = '';
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const [showPaperModal, setShowPaperModal] = useState(false);
  const hasValidFiles = files.some(f => f.status === 'valid' || f.status === 'warning');

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2 text-xs text-surface-400">
            <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <ChevronRight size={12} />
            {productSlug && (<><Link to={`/product/${productSlug}`} className="hover:text-brand-600 transition-colors capitalize">{productSlug.replace('-', ' ')}</Link><ChevronRight size={12} /></>)}
            <span className="text-surface-700 font-medium">Upload Artwork</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-3xl font-bold text-surface-900 mb-3">Upload Your Artwork</h1>
          <p className="text-surface-500 max-w-lg mx-auto">Upload your print-ready file and we'll validate it for quality. You can review and edit in our Design Studio before ordering.</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Upload Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Drop Zone */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <label
                className={`relative block border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${
                  isDragging ? 'border-brand-500 bg-brand-50/50' : 'border-surface-300 hover:border-brand-400 hover:bg-surface-50'
                }`}
                onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
              >
                <input type="file" multiple onChange={handleFileSelect} className="hidden" accept=".pdf,.ai,.psd,.png,.jpg,.jpeg,.svg,.eps,.tiff,.tif" />
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center mb-4 transition-transform ${isDragging ? 'scale-110' : ''}`}>
                  <Upload size={28} className="text-brand-600" />
                </div>
                <h3 className="text-lg font-bold text-surface-800 mb-1">Drag & drop your files here</h3>
                <p className="text-sm text-surface-400 mb-4">or click to browse from your computer</p>
                <span className="inline-block px-4 py-2 bg-brand-600 text-white text-sm font-semibold rounded-xl">Select Files</span>
                <p className="text-[10px] text-surface-300 mt-4">PDF, AI, PSD, PNG, JPG, SVG, EPS, TIFF • Max 100MB per file</p>
              </label>
            </motion.div>

            {/* Uploaded Files */}
            <AnimatePresence>
              {files.length > 0 && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-3">
                  <h3 className="text-sm font-semibold text-surface-700">Uploaded Files</h3>
                  {files.map(file => (
                    <motion.div
                      key={file.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-center gap-4 p-4 bg-white rounded-xl border border-surface-200"
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        file.status === 'valid' ? 'bg-emerald-100' : file.status === 'warning' ? 'bg-amber-100' : file.status === 'error' ? 'bg-red-100' : 'bg-surface-100'
                      }`}>
                        <FileText size={18} className={
                          file.status === 'valid' ? 'text-emerald-600' : file.status === 'warning' ? 'text-amber-600' : file.status === 'error' ? 'text-red-600' : 'text-surface-400'
                        } />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-surface-800 truncate">{file.name}</span>
                          <span className="text-[10px] text-surface-400 flex-shrink-0">{file.size}</span>
                        </div>
                        {(file.status === 'uploading' || file.status === 'validating') && (
                          <div className="mt-2">
                            <div className="h-1.5 bg-surface-100 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-brand-500 rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: `${file.progress}%` }}
                                transition={{ duration: 0.3 }}
                              />
                            </div>
                            <p className="text-[10px] text-surface-400 mt-1">
                              {file.status === 'validating' ? 'Validating file...' : `Uploading ${Math.round(file.progress)}%`}
                            </p>
                          </div>
                        )}
                        {file.status === 'valid' && (
                          <div className="flex items-center gap-1 mt-1"><CheckCircle2 size={12} className="text-emerald-500" /><span className="text-[11px] text-emerald-600 font-medium">File validated — ready for print</span></div>
                        )}
                        {file.status === 'warning' && file.issues && (
                          <div className="mt-1.5 space-y-1">
                            {file.issues.map((issue, i) => (
                              <div key={i} className="flex items-start gap-1">
                                <AlertCircle size={11} className="text-amber-500 mt-0.5 flex-shrink-0" />
                                <span className="text-[10px] text-amber-600">{issue}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <button onClick={() => removeFile(file.id)} className="p-1.5 hover:bg-surface-100 rounded-lg transition-colors">
                        <Trash2 size={14} className="text-surface-400" />
                      </button>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dual CTAs */}
            {hasValidFiles && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => navigate('/editor')}
                    className="px-6 py-4 bg-white border-2 border-brand-500 text-brand-700 font-bold rounded-xl hover:bg-brand-50 transition-all flex items-center justify-center gap-2 text-sm"
                  >
                    <Palette size={16} /> Review in Design Studio
                  </button>
                  <button
                    onClick={() => setShowPaperModal(true)}
                    className="px-6 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-600/20 transition-all flex items-center justify-center gap-2 text-sm"
                  >
                    <ShoppingCart size={16} /> Proceed to Checkout
                  </button>
                </div>
                <p className="text-[10px] text-surface-400 text-center">
                  "Review in Design Studio" lets you edit before ordering. "Proceed to Checkout" takes you straight to paper selection and cart.
                </p>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Supported Formats */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl border border-surface-200 p-5">
              <h3 className="text-sm font-bold text-surface-800 mb-4">Supported Formats</h3>
              <div className="space-y-2">
                {SUPPORTED_FORMATS.map(fmt => (
                  <div key={fmt.ext} className="flex items-center justify-between py-1.5">
                    <div className="flex items-center gap-2">
                      <fmt.icon size={14} className="text-surface-400" />
                      <span className="text-xs font-medium text-surface-700">.{fmt.ext.toLowerCase()}</span>
                      <span className="text-[10px] text-surface-400">{fmt.desc}</span>
                    </div>
                    {fmt.recommended && <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">RECOMMENDED</span>}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* File Guidelines */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-blue-50/50 rounded-2xl border border-blue-100 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Info size={16} className="text-blue-600" />
                <h3 className="text-sm font-bold text-blue-800">File Guidelines</h3>
              </div>
              <ul className="space-y-2">
                {FILE_GUIDELINES.map(g => (
                  <li key={g} className="flex items-start gap-2 text-xs text-blue-700">
                    <div className="w-1 h-1 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                    {g}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Paper Selection Modal */}
      <PaperSelectModal
        open={showPaperModal}
        onClose={() => setShowPaperModal(false)}
        productName="Uploaded Artwork"
      />
    </div>
  );
}
