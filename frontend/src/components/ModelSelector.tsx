import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Cpu, Zap, Scale, Star, Check } from 'lucide-react';

export interface ModelOption {
  id: string;
  name: string;
  speed: string;
  quality: string;
  icon: typeof Cpu;
  badge: string;
  badgeColor: string;
}

export const MODELS: ModelOption[] = [
  { 
    id: 'groq', 
    name: 'Groq', 
    speed: 'Fastest (0.1s)', 
    quality: 'Good quality', 
    icon: Zap,
    badge: 'Fastest ⚡',
    badgeColor: 'bg-amber-500/10 text-amber-500 border-amber-500/20'
  },
  { 
    id: 'gemini', 
    name: 'Gemini', 
    speed: 'Fast (0.4s)', 
    quality: 'High quality', 
    icon: Scale,
    badge: 'Balanced ⚖️',
    badgeColor: 'bg-teal-500/10 text-teal-500 border-teal-500/20'
  },
  { 
    id: 'openai', 
    name: 'OpenAI', 
    speed: 'Moderate (1.2s)', 
    quality: 'Highest quality', 
    icon: Star,
    badge: 'Highest Quality ⭐',
    badgeColor: 'bg-purple-500/10 text-purple-500 border-purple-500/20'
  }
];

interface ModelSelectorProps {
  selectedModelId: string;
  onSelectModel: (id: string) => void;
  align?: 'left' | 'right';
}

export function ModelSelector({ selectedModelId, onSelectModel, align = 'left' }: ModelSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentModel = MODELS.find(m => m.id === selectedModelId) || MODELS[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const CurrentIcon = currentModel.icon;

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-[#161616] hover:border-teal-500/40 dark:hover:border-teal-500/30 transition-all duration-200 shadow-sm"
      >
        <CurrentIcon size={16} className="text-teal-500" />
        <span className="font-bold">{currentModel.name}</span>
        <span className={`text-[10px] px-2 py-0.5 rounded-full border ${currentModel.badgeColor} font-semibold`}>
          {currentModel.badge}
        </span>
        <ChevronDown 
          size={14} 
          className={`text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-teal-500' : ''}`} 
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={`absolute z-50 mt-2 w-72 bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl overflow-hidden ${
              align === 'right' ? 'right-0' : 'left-0'
            }`}
          >
            <div className="p-2 border-b border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-black/30">
              <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider px-2">
                Select Generation Model
              </span>
            </div>
            
            <div className="p-1.5 space-y-1">
              {MODELS.map((model) => {
                const isSelected = model.id === selectedModelId;
                const ModelIcon = model.icon;
                return (
                  <button
                    key={model.id}
                    onClick={() => {
                      onSelectModel(model.id);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 relative ${
                      isSelected 
                        ? 'bg-teal-50/50 dark:bg-teal-500/10 border border-teal-200/50 dark:border-teal-500/20' 
                        : 'hover:bg-gray-50 dark:hover:bg-[#161616] border border-transparent'
                    }`}
                  >
                    <div className={`p-2 rounded-lg shrink-0 ${
                      isSelected 
                        ? 'bg-teal-100 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400' 
                        : 'bg-gray-100 dark:bg-gray-900 text-gray-500 dark:text-gray-400'
                    }`}>
                      <ModelIcon size={16} />
                    </div>

                    <div className="flex-1 min-w-0 pr-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm text-gray-900 dark:text-white">
                          {model.name}
                        </span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded border font-semibold ${model.badgeColor}`}>
                          {model.badge}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5 text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                        <div className="flex items-center gap-1">
                          <span className="text-gray-400 dark:text-gray-600">Speed:</span>
                          <span className="text-teal-600 dark:text-teal-400">{model.speed}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-gray-400 dark:text-gray-600">Quality:</span>
                          <span>{model.quality}</span>
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-teal-500">
                        <Check size={16} strokeWidth={3} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
