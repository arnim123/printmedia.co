// ============================================================
// PrintCraft Studio — Uploads Panel
// Drag-drop file upload with preview grid
// ============================================================

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { Upload, Image as ImageIcon, FileText, Trash2, Plus } from 'lucide-react';
import { useEditorStore, createImageObject } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';

interface UploadedFile {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  thumbnail: string;
}

export function UploadsPanel() {
  const [uploads, setUploads] = useState<UploadedFile[]>([]);
  const addObject = useEditorStore(s => s.addObject);
  const pushState = useHistoryStore(s => s.pushState);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    acceptedFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        const newUpload: UploadedFile = {
          id: Date.now().toString() + Math.random().toString(36).slice(2),
          name: file.name,
          url: dataUrl,
          type: file.type,
          size: file.size,
          thumbnail: dataUrl,
        };
        setUploads(prev => [newUpload, ...prev]);
      };
      reader.readAsDataURL(file);
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg'],
      'application/pdf': ['.pdf'],
    },
    maxSize: 50 * 1024 * 1024, // 50MB
  });

  const addToCanvas = (upload: UploadedFile) => {
    pushState();
    const img = new window.Image();
    img.onload = () => {
      const maxW = 400;
      const ratio = img.width / img.height;
      const width = Math.min(img.width, maxW);
      const height = width / ratio;

      addObject(createImageObject(upload.url, {
        name: upload.name,
        width,
        height,
        x: 100,
        y: 100,
      }));
    };
    img.src = upload.url;
  };

  const removeUpload = (id: string) => {
    setUploads(prev => prev.filter(u => u.id !== id));
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
  };

  return (
    <div className="p-3">
      <h3 className="text-sm font-semibold text-surface-800 mb-3">Uploads</h3>

      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-xl p-6 text-center cursor-pointer
          transition-all duration-200 mb-4
          ${isDragActive
            ? 'border-brand-400 bg-brand-50/50'
            : 'border-surface-200 hover:border-brand-300 hover:bg-surface-50'
          }
        `}
      >
        <input {...getInputProps()} />
        <div className={`w-10 h-10 mx-auto rounded-xl flex items-center justify-center mb-2
          ${isDragActive ? 'bg-brand-100' : 'bg-surface-100'}`}>
          <Upload size={20} className={isDragActive ? 'text-brand-500' : 'text-surface-400'} />
        </div>
        <p className="text-xs font-medium text-surface-600 mb-1">
          {isDragActive ? 'Drop files here' : 'Drag & drop files'}
        </p>
        <p className="text-[10px] text-surface-400">
          PNG, JPG, SVG, PDF — Max 50MB
        </p>
      </div>

      {/* Upload Button */}
      <button
        onClick={() => {
          const input = document.createElement('input');
          input.type = 'file';
          input.multiple = true;
          input.accept = 'image/*,.pdf,.svg';
          input.onchange = (e) => {
            const files = (e.target as HTMLInputElement).files;
            if (files) onDrop(Array.from(files));
          };
          input.click();
        }}
        className="w-full flex items-center justify-center gap-2 py-2 mb-4 text-xs font-medium
          text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors"
      >
        <Plus size={14} />
        Upload Files
      </button>

      {/* Uploaded Files Grid */}
      {uploads.length === 0 ? (
        <div className="text-center py-8">
          <ImageIcon size={32} className="mx-auto text-surface-200 mb-2" />
          <p className="text-xs text-surface-400">No uploads yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          <AnimatePresence>
            {uploads.map((upload) => (
              <motion.div
                key={upload.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative rounded-lg overflow-hidden border border-surface-200
                  hover:border-brand-300 cursor-pointer transition-all"
                onClick={() => addToCanvas(upload)}
              >
                {upload.type.startsWith('image/') ? (
                  <img
                    src={upload.thumbnail}
                    alt={upload.name}
                    className="w-full aspect-square object-cover"
                  />
                ) : (
                  <div className="w-full aspect-square bg-surface-100 flex items-center justify-center">
                    <FileText size={24} className="text-surface-300" />
                  </div>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors
                  flex items-end">
                  <div className="w-full p-1.5 bg-gradient-to-t from-black/60 to-transparent
                    opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-[9px] text-white truncate font-medium">{upload.name}</p>
                    <p className="text-[8px] text-white/60">{formatSize(upload.size)}</p>
                  </div>
                </div>

                {/* Delete */}
                <button
                  onClick={(e) => { e.stopPropagation(); removeUpload(upload.id); }}
                  className="absolute top-1 right-1 w-5 h-5 rounded-md bg-red-500/80 text-white
                    flex items-center justify-center opacity-0 group-hover:opacity-100
                    hover:bg-red-600 transition-all"
                >
                  <Trash2 size={10} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
