import { useState, useEffect } from 'react';
import { X, Download, ZoomIn, ZoomOut, Play, Pause, VolumeX, Volume2 } from 'lucide-react';

export default function EvidenceViewer({ isOpen, onClose, evidenceUrl, evidenceTitle }) {
  const [zoom, setZoom] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getFileType = (url) => {
    if (!url) return 'unknown';
    
    const extension = url.split('.').pop()?.toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(extension)) return 'image';
    if (['mp4', 'webm', 'ogg'].includes(extension)) return 'video';
    if (['mp3', 'wav', 'ogg'].includes(extension)) return 'audio';
    return 'document';
  };

  const fileType = getFileType(evidenceUrl);

  const renderMedia = () => {
    switch (fileType) {
      case 'image':
        return (
          <div className="relative">
            <img
              src={evidenceUrl}
              alt={evidenceTitle}
              className="max-w-full max-h-full object-contain"
              style={{ transform: `scale(${zoom})` }}
            />
            <div className="absolute top-4 right-4 flex space-x-2">
              <button
                onClick={() => setZoom(Math.min(zoom + 0.25, 3))}
                className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-colors"
                aria-label="Zoom in"
              >
                <ZoomIn size={18} />
              </button>
              <button
                onClick={() => setZoom(Math.max(zoom - 0.25, 0.5))}
                className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-colors"
                aria-label="Zoom out"
              >
                <ZoomOut size={18} />
              </button>
            </div>
          </div>
        );
      case 'video':
        return (
          <video
            src={evidenceUrl}
            controls
            className="max-w-full max-h-full"
            autoPlay={isPlaying}
            muted={isMuted}
          >
            Your browser does not support the video tag.
          </video>
        );
      case 'audio':
        return (
          <div className="flex flex-col items-center space-y-6">
            <div className="w-24 h-24 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center">
              <Volume2 className="w-12 h-12 text-white" />
            </div>
            <audio
              src={evidenceUrl}
              controls
              className="w-full max-w-md"
              autoPlay={isPlaying}
              muted={isMuted}
            >
              Your browser does not support the audio element.
            </audio>
          </div>
        );
      default:
        return (
          <div className="text-center">
            <p className="text-gray-300 mb-4">Document preview not available</p>
            <a
              href={evidenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-cyan-500/20 text-cyan-300 rounded-lg hover:bg-cyan-500/30 transition-colors"
            >
              <Download className="mr-2 w-4 h-4" />
              Download Document
            </a>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-6xl max-h-[90vh] glass-card p-6 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-cyan-300 truncate pr-4">
            {evidenceTitle}
          </h3>
          <div className="flex items-center space-x-2">
            <a
              href={evidenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors"
              aria-label="Download evidence"
            >
              <Download size={18} />
            </a>
            <button
              onClick={onClose}
              className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
              aria-label="Close viewer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Media Content */}
        <div className="flex items-center justify-center h-full max-h-[calc(90vh-120px)] overflow-auto">
          {renderMedia()}
        </div>
      </div>
    </div>
  );
}