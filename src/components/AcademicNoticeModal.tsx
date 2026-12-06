import React, { useEffect } from 'react';
import { X, GraduationCap } from 'lucide-react';

interface AcademicNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AcademicNoticeModal: React.FC<AcademicNoticeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="academic-notice-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#0c0c10] border border-[#26262e] text-white shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-neutral-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
          aria-label="Close academic notice"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-5">
          <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-neutral-400">
            <GraduationCap className="w-4 h-4 text-white shrink-0" />
            <span>Academic Prototype Notice</span>
          </div>

          <h2
            id="academic-notice-title"
            className="text-xl sm:text-2xl font-display font-bold tracking-tight text-white"
          >
            Flinders University Assessment Prototype
          </h2>

          <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
            This website is a student-created prototype developed for an academic assessment at Flinders University. The business, products and services presented are fictional and are not available for purchase or commercial engagement. This website is intended for educational purposes only.
          </p>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-neutral-200 text-black font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              I Understand
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
