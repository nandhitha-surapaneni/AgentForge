import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, X, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';

interface PromptEnhancerModalProps {
  isOpen: boolean;
  onClose: () => void;
  originalPrompt: string;
  onAccept: (enhancedPrompt: string) => void;
}

export function PromptEnhancerModal({ isOpen, onClose, originalPrompt, onAccept }: PromptEnhancerModalProps) {
  const [isEnhancing, setIsEnhancing] = useState(true);
  const [enhancedPrompt, setEnhancedPrompt] = useState('');

  useEffect(() => {
    if (isOpen) {
      setIsEnhancing(true);
      // Simulate AI enhancing process
      const timer = setTimeout(() => {
        setIsEnhancing(false);
        // Mock enhanced prompt
        setEnhancedPrompt(
          originalPrompt.trim() + 
          ' with a modern, responsive UI using Tailwind CSS. Include secure authentication, a scalable PostgreSQL database for storing records, real-time analytics dashboard, and an elegant RESTful API architecture. Ensure the system is highly performant and accessible.'
        );
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isOpen, originalPrompt]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-800"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3 text-teal-600 dark:text-teal-400">
                <Sparkles size={24} />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Enhance Prompt</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-gray-800">
              {/* Original */}
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Original Prompt</h3>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 max-h-[160px] overflow-y-auto scrollbar-thin">
                  {originalPrompt || <span className="italic text-gray-400">Empty prompt</span>}
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center">
                <div className="p-2 rounded-full bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400">
                  <ArrowRight size={20} className="rotate-90 sm:rotate-0" />
                </div>
              </div>

              {/* Enhanced */}
              <div>
                <h3 className="text-sm font-semibold text-teal-600 dark:text-teal-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Sparkles size={14} />
                  Enhanced by AI
                </h3>
                <div className="p-4 rounded-xl bg-teal-50/50 dark:bg-teal-500/5 border border-teal-200 dark:border-teal-500/20 text-gray-900 dark:text-gray-100 min-h-[120px] max-h-[240px] overflow-y-auto scrollbar-thin relative">
                  {isEnhancing ? (
                    <div className="absolute inset-0 flex items-center justify-center gap-3 text-teal-600 dark:text-teal-400">
                      <Loader2 size={24} className="animate-spin" />
                      <span className="font-medium animate-pulse">Analyzing and enhancing...</span>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      {enhancedPrompt}
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 p-6 bg-gray-50 dark:bg-gray-950/50 border-t border-gray-200 dark:border-gray-800">
              <button 
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg text-sm font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => onAccept(enhancedPrompt)}
                disabled={isEnhancing}
                className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-teal-600 hover:bg-teal-500 text-white transition-colors disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-teal-500/20"
              >
                <Sparkles size={16} />
                Accept & Use
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
