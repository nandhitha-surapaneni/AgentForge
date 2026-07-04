import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight,
  Target,
  Briefcase,
  Home,
  FileSearch,
  BookOpen,
  Users,
  ShoppingCart,
  LineChart,
  ShieldCheck,
  LayoutDashboard,
  BarChart3,
  Bot,
  Bell,
  CreditCard,
  MessageSquare,
  Lock,
  X,
  Wand2,
  ChevronDown
} from 'lucide-react';
import { PromptEnhancerModal } from './PromptEnhancerModal';
import { ModelSelector } from './ModelSelector';

interface LandingPageProps {
  onGenerate: (prompt: string) => void;
  selectedModelId: string;
  onSelectModel: (id: string) => void;
}

const TEMPLATES = [
  { id: 1, icon: Target, title: "Placement Tracker Pro", desc: "Build a placement tracker with recruiter dashboard, student profiles, interview scheduling, analytics and offer management." },
  { id: 2, icon: FileSearch, title: "AI Resume Analyzer", desc: "Build an AI resume analysis platform with resume scoring, skill matching and improvement suggestions." },
  { id: 3, icon: ShoppingCart, title: "E-Commerce Platform", desc: "Build a complete e-commerce store with product catalog, shopping cart, checkout flow, and inventory management." },
  { id: 4, icon: BookOpen, title: "Student Dashboard", desc: "Build a student management website with student profiles, grade tracking, course enrollment, and advisor communications." },
  { id: 5, icon: CreditCard, title: "Expense Manager", desc: "Build an expense manager for roommates to split bills, track shared expenses, and calculate outstanding balances." },
  { id: 6, icon: LineChart, title: "Fitness Tracker Pro", desc: "Build a personalized fitness tracker with workout logging, active habit streaks, and visual health analytics charts." },
];

// Base chips
const BASE_CHIPS = [
  { id: 1, icon: ShieldCheck, label: "Authentication" },
  { id: 2, icon: LayoutDashboard, label: "Admin Dashboard" },
  { id: 3, icon: BarChart3, label: "Analytics" },
  { id: 4, icon: Bot, label: "AI Chatbot" },
  { id: 5, icon: Bell, label: "Notifications" },
  { id: 6, icon: CreditCard, label: "Payment Gateway" },
  { id: 7, icon: MessageSquare, label: "Real-time Chat" },
  { id: 8, icon: Lock, label: "Role Based Access" },
];

export function LandingPage({ onGenerate, selectedModelId, onSelectModel }: LandingPageProps) {
  const [prompt, setPrompt] = useState("");
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [isEnhanceModalOpen, setIsEnhanceModalOpen] = useState(false);

  // Dynamic suggestions based on prompt content
  const getSuggestedChips = () => {
    const lowerPrompt = prompt.toLowerCase();
    let suggestions = [...BASE_CHIPS];
    
    if (lowerPrompt.includes('placement') || lowerPrompt.includes('student') || lowerPrompt.includes('recruiter')) {
      suggestions = [
        { id: 101, icon: Users, label: "Student Profiles" },
        { id: 102, icon: Briefcase, label: "Recruiter Dashboard" },
        { id: 103, icon: BookOpen, label: "Interview Scheduling" },
        { id: 104, icon: LineChart, label: "Offer Analytics" },
        ...suggestions.slice(0, 4)
      ];
    } else if (lowerPrompt.includes('ecommerce') || lowerPrompt.includes('store') || lowerPrompt.includes('shop')) {
      suggestions = [
        { id: 201, icon: ShoppingCart, label: "Shopping Cart" },
        { id: 202, icon: CreditCard, label: "Payments" },
        { id: 203, icon: LayoutDashboard, label: "Inventory" },
        { id: 204, icon: FileSearch, label: "Orders" },
        ...suggestions.slice(0, 4)
      ];
    }
    return suggestions;
  };

  const currentChips = getSuggestedChips();

  const handleGenerate = () => {
    console.log("LandingPage handleGenerate called with prompt:", prompt);
    if (prompt.trim()) {
      onGenerate(prompt);
    }
  };

  const toggleChip = (chipLabel: string) => {
    const isSelected = selectedChips.includes(chipLabel);
    if (!isSelected) {
      setSelectedChips(prev => [...prev, chipLabel]);
      const textToAppend = selectedChips.length === 0 ? ` with ${chipLabel}` : `, ${chipLabel}`;
      setPrompt(current => (current.trim() + textToAppend).trim());
    } else {
      setSelectedChips(prev => prev.filter(c => c !== chipLabel));
    }
  };

  return (
    <div className="flex-1 overflow-y-auto w-full flex flex-col items-center justify-start pt-16 pb-24 px-4 sm:px-6 bg-[#fbfbfb] dark:bg-[#0a0a0a] transition-colors duration-300 relative">
      <PromptEnhancerModal 
        isOpen={isEnhanceModalOpen} 
        onClose={() => setIsEnhanceModalOpen(false)} 
        originalPrompt={prompt} 
        onAccept={(enhancedPrompt) => {
          setPrompt(enhancedPrompt);
          setIsEnhanceModalOpen(false);
        }} 
      />
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl flex flex-col items-center text-center space-y-6"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-500/10 border border-teal-200 dark:border-teal-500/20 text-teal-700 dark:text-teal-400 text-sm font-medium mb-4">
          <Sparkles size={16} />
          <span>AgentForge AI</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-gray-900 dark:text-white mb-2">
          What would you like to build today?
        </h1>
        
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mb-8">
          Describe your application idea and let AI agents build the software product.
        </p>

        {/* Model Selector & Prompt Input */}
        <div className="w-full relative group flex flex-col gap-2">
          
          {/* Model Selector */}
          <div className="self-start relative z-20">
            <ModelSelector selectedModelId={selectedModelId} onSelectModel={onSelectModel} />
          </div>

          <div className="absolute -inset-1 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition duration-500 hidden dark:block"></div>
          <div className="relative bg-white dark:bg-[#111111] backdrop-blur-xl border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-2xl transition-all focus-within:border-teal-500/50 focus-within:ring-4 focus-within:ring-teal-500/10">
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Build a placement tracker with recruiter dashboard, student profiles, analytics, and interview workflows..."
              className="w-full h-40 bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600 p-6 resize-none focus:outline-none text-lg"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleGenerate();
                }
              }}
            />
            <div className="flex items-center justify-between px-6 py-4 bg-gray-50/50 dark:bg-[#0a0a0a]/50 border-t border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-4 text-xs font-mono text-gray-500">
                <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-black font-bold shadow-sm">Enter</kbd> to Generate</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsEnhanceModalOpen(true)}
                  disabled={!prompt.trim()}
                  className="px-4 py-2.5 rounded-xl text-sm font-bold text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-500/10 disabled:opacity-50 transition-colors flex items-center gap-2 border border-teal-200 dark:border-teal-500/20"
                >
                  <Wand2 size={16} />
                  Enhance
                </button>
                <button 
                  onClick={() => {
                    console.log("Generate button clicked");
                    handleGenerate();
                  }}
                  disabled={!prompt.trim()}
                  className="px-6 py-2.5 rounded-xl text-sm font-bold bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 disabled:opacity-50 transition-all flex items-center gap-2 shadow-lg"
                >
                  Generate
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Chips */}
        <div className="w-full mt-8 text-center sm:text-left">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <Sparkles size={14} className="text-teal-500" /> Smart Suggestions
            </h3>
          </div>
          <div className="flex flex-wrap justify-center sm:justify-start gap-3">
            <AnimatePresence mode="popLayout">
              {currentChips.map((chip) => {
                const isSelected = selectedChips.includes(chip.label);
                return (
                  <motion.button
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    key={chip.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleChip(chip.label)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all text-sm font-medium shadow-sm ${
                      isSelected 
                        ? 'bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-400 border-teal-300 dark:border-teal-500/30 shadow-[0_0_15px_rgba(20,184,166,0.3)]' 
                        : 'bg-white dark:bg-gray-900/50 border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:border-teal-300 dark:hover:border-teal-500/30 hover:bg-teal-50 dark:hover:bg-teal-500/5 hover:text-teal-600 dark:hover:text-teal-300'
                    }`}
                  >
                    <chip.icon size={14} className={isSelected ? 'opacity-100' : 'opacity-70'} />
                    {chip.label}
                    {isSelected && <X size={14} className="ml-1" />}
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Templates */}
        <div className="w-full mt-12 text-left">
          <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 mb-6 uppercase tracking-wider">Quick Fill Templates</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TEMPLATES.map((template) => (
              <motion.button
                key={template.id}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setPrompt(template.desc)}
                className="flex flex-col items-start p-6 rounded-2xl bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800 hover:border-teal-500/50 hover:shadow-xl dark:hover:bg-[#161616] transition-all text-left h-full group shadow-sm relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform"></div>
                <div className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-center justify-center mb-4 text-emerald-500 dark:text-emerald-400 group-hover:scale-110 transition-transform shadow-sm relative z-10">
                  <template.icon size={24} />
                </div>
                <h4 className="text-gray-900 dark:text-white font-bold mb-2 text-lg relative z-10">{template.title}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed relative z-10">{template.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-teal-600 dark:text-teal-400 text-sm font-bold opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all relative z-10">
                  Use this prompt <ArrowRight size={16} />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

      </motion.div>
    </div>
  );
}
