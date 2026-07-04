import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Layout, Server, Network, CheckCircle2, Loader2, Circle, Sparkles, TerminalSquare, Eye, EyeOff, Bot, Database, Code2, Wrench } from 'lucide-react';

const steps = [
  { id: 'planner', label: 'Planner Agent', desc: 'Analyzing prompt requirements', icon: Brain },
  { id: 'ui', label: 'UI Agent', desc: 'Synthesizing frontend components', icon: Layout },
  { id: 'backend', label: 'Backend Agent', desc: 'Architecting database models & endpoints', icon: Server },
  { id: 'code', label: 'Code Agent', desc: 'Combining generated files & testing', icon: Network },
];

interface LogEntry {
  time: number;
  agent: string;
  message: string;
  color: string;
  icon: any;
}

const LOG_TIMELINE: LogEntry[] = [
  { time: 100, agent: 'Planner Agent', message: 'Analyzing prompt requirements...', color: 'text-blue-400 border-blue-500/20 bg-blue-500/5', icon: Brain },
  { time: 600, agent: 'Planner Agent', message: 'Defining application modules and entities...', color: 'text-blue-400 border-blue-500/20 bg-blue-500/5', icon: Brain },
  { time: 1200, agent: 'Planner Agent', message: 'Planning component structure and layout flows...', color: 'text-blue-400 border-blue-500/20 bg-blue-500/5', icon: Brain },
  { time: 1800, agent: 'Planner Agent', message: 'Determining backend API routes and data schema...', color: 'text-blue-400 border-blue-500/20 bg-blue-500/5', icon: Brain },
  { time: 2200, agent: 'Planner Agent', message: 'Specifications approved. Handoff to UI Agent.', color: 'text-blue-400 border-blue-500/20 bg-blue-500/5', icon: Brain },
  
  { time: 2600, agent: 'UI Agent', message: 'Designing responsive navigation and viewport...', color: 'text-pink-400 border-pink-500/20 bg-pink-500/5', icon: Layout },
  { time: 3100, agent: 'UI Agent', message: 'Building typography scale and layout sheets...', color: 'text-pink-400 border-pink-500/20 bg-pink-500/5', icon: Layout },
  { time: 3700, agent: 'UI Agent', message: 'Applying Tailwind CSS theme configuration...', color: 'text-pink-400 border-pink-500/20 bg-pink-500/5', icon: Layout },
  { time: 4300, agent: 'UI Agent', message: 'Scaffolding custom elements and micro-interactions...', color: 'text-pink-400 border-pink-500/20 bg-pink-500/5', icon: Layout },
  { time: 4800, agent: 'UI Agent', message: 'Frontend UI layout assembly completed.', color: 'text-pink-400 border-pink-500/20 bg-pink-500/5', icon: Layout },
  
  { time: 5100, agent: 'Backend Agent', message: 'Scaffolding Express server entry points...', color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5', icon: Server },
  { time: 5600, agent: 'Backend Agent', message: 'Defining database models and controllers...', color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5', icon: Database },
  { time: 6200, agent: 'Backend Agent', message: 'Generating rest API endpoints with sample seeds...', color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5', icon: Server },
  { time: 6800, agent: 'Backend Agent', message: 'Integrating validation and error handlers...', color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5', icon: Server },
  { time: 7300, agent: 'Backend Agent', message: 'Backend routes and models configured.', color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5', icon: Database },
  
  { time: 7600, agent: 'Code Agent', message: 'Combining client screens and server routing...', color: 'text-orange-400 border-orange-500/20 bg-orange-500/5', icon: Code2 },
  { time: 8200, agent: 'Code Agent', message: 'Pruning unnecessary resources and optimizing bundles...', color: 'text-orange-400 border-orange-500/20 bg-orange-500/5', icon: Wrench },
  { time: 8700, agent: 'Code Agent', message: 'Compiling applet modules into executable code...', color: 'text-orange-400 border-orange-500/20 bg-orange-500/5', icon: Code2 },
  { time: 9200, agent: 'Code Agent', message: 'Running lint and verifying build target...', color: 'text-orange-400 border-orange-500/20 bg-orange-500/5', icon: Wrench },
  { time: 9600, agent: 'Code Agent', message: 'AgentForge bundle loaded and ready for launch!', color: 'text-orange-400 border-orange-500/20 bg-orange-500/5', icon: Code2 }
];

export function GenerationLoading({ onComplete }: { onComplete: () => void }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [showThinking, setShowThinking] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    // Increment steps over time
    if (currentStepIndex >= steps.length) {
      const timer = setTimeout(() => {
        onComplete();
      }, 800);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setCurrentStepIndex(prev => prev + 1);
    }, 2500); // 2.5s per step, 4 steps = 10s total

    return () => clearTimeout(timer);
  }, [currentStepIndex, onComplete]);

  // Elapsed time tracker for smooth log stream
  useEffect(() => {
    startTimeRef.current = Date.now();
    const interval = setInterval(() => {
      setElapsedTime(Date.now() - startTimeRef.current);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Auto-scroll logs to bottom
  useEffect(() => {
    if (showThinking && terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [elapsedTime, showThinking]);

  // Filter logs that should have appeared by now
  const visibleLogs = LOG_TIMELINE.filter(log => log.time <= elapsedTime);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 w-full h-full bg-white dark:bg-[#050505] transition-colors duration-300">
      
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
         <motion.div 
           animate={{ scale: [1, 1.15, 1], opacity: [0.08, 0.15, 0.08] }}
           transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
           className="w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl absolute" 
         />
      </div>

      <div className="w-full max-w-4xl flex flex-col items-center relative z-10 h-full max-h-[820px] justify-center">
        
        <div className="flex flex-col items-center flex-shrink-0">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 relative mb-8"
          >
            <div className="absolute inset-0 border-[3px] border-gray-100 dark:border-gray-900 rounded-full"></div>
            <div className="absolute inset-0 border-[3px] border-teal-500 rounded-full border-t-transparent animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-black rounded-full m-1.5 shadow-[0_0_25px_rgba(20,184,166,0.25)]">
               <Sparkles size={24} className="text-teal-500 animate-pulse" />
            </div>
          </motion.div>
          
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white mb-3 tracking-tight">
            Synthesizing Codebase
          </h2>
          <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mb-6 text-center max-w-lg leading-relaxed">
            Orchestrating specialized AI agents to generate code, wire state models, and prepare your workspace.
          </p>

          {/* Toggle Control */}
          <button 
            onClick={() => setShowThinking(!showThinking)}
            className={`mb-8 px-5 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2.5 transition-all shadow-sm ${
              showThinking 
                ? 'bg-teal-600 border-teal-500 text-white shadow-teal-500/20' 
                : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            {showThinking ? <EyeOff size={14} /> : <Eye size={14} />}
            {showThinking ? 'Hide Agent Thinking' : 'Show Agent Thinking'}
          </button>
        </div>

        {/* Dynamic Inner Section */}
        <div className="w-full relative flex-1 min-h-[360px] flex flex-col items-center">
          
          {/* Main Grid View */}
          <motion.div 
            animate={{ 
              opacity: showThinking ? 0 : 1, 
              scale: showThinking ? 0.95 : 1,
              y: showThinking ? 25 : 0,
              pointerEvents: showThinking ? 'none' : 'auto'
            }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex flex-col items-center justify-start w-full"
          >
            <div className="w-full max-w-3xl">
              {/* Progress Bar */}
              <div className="w-full h-2 bg-gray-100 dark:bg-gray-900 rounded-full overflow-hidden mb-10 border border-gray-200/20 dark:border-gray-800/20">
                <motion.div 
                  className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full relative"
                  initial={{ width: '0%' }}
                  animate={{ width: `${(Math.min(currentStepIndex, steps.length) / steps.length) * 100}%` }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </motion.div>
              </div>

              {/* Status Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                {steps.map((step, index) => {
                  const isCompleted = index < currentStepIndex;
                  const isCurrent = index === currentStepIndex;
                  const IconComponent = step.icon;

                  return (
                    <motion.div 
                      key={step.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`p-4.5 rounded-xl border flex items-center gap-4 transition-all duration-300 ${
                        isCompleted 
                          ? 'bg-emerald-500/5 border-emerald-500/20 shadow-sm' 
                          : isCurrent 
                            ? 'bg-teal-500/5 dark:bg-teal-500/10 border-teal-500/40 dark:border-teal-500/30 shadow-md shadow-teal-500/5 scale-[1.01]' 
                            : 'bg-gray-50/50 dark:bg-gray-900/10 border-gray-100 dark:border-gray-900 opacity-50'
                      }`}
                    >
                      <div className={`p-2.5 rounded-lg shrink-0 ${
                        isCompleted ? 'bg-emerald-500/10 text-emerald-500' 
                        : isCurrent ? 'bg-teal-500/20 text-teal-500 animate-pulse'
                        : 'bg-gray-100 dark:bg-gray-900 text-gray-400'
                      }`}>
                        <IconComponent size={18} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className={`text-xs font-bold uppercase tracking-wider ${
                          isCompleted || isCurrent ? 'text-gray-900 dark:text-white font-extrabold' : 'text-gray-400'
                        }`}>{step.label}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">{step.desc}</p>
                      </div>

                      <div className="flex-shrink-0">
                        {isCompleted ? (
                          <CheckCircle2 size={18} className="text-emerald-500" />
                        ) : isCurrent ? (
                          <Loader2 size={18} className="text-teal-500 animate-spin" />
                        ) : (
                          <Circle size={18} className="text-gray-200 dark:text-gray-800" />
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Real-time Agent Thinking Terminal */}
          <AnimatePresence>
            {showThinking && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.96, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -20 }}
                className="absolute inset-0 flex justify-center w-full max-w-3xl h-full"
              >
                <div className="w-full bg-black border border-gray-800 rounded-2xl shadow-2xl overflow-hidden font-mono text-xs flex flex-col h-[380px] self-start border-teal-500/10">
                  
                  {/* Terminal Header */}
                  <div className="px-4 py-3 bg-[#0d0d0d] border-b border-gray-900 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-2 text-gray-400">
                      <TerminalSquare size={14} className="text-teal-500 animate-pulse" />
                      <span className="font-bold tracking-wider text-[10px] uppercase text-gray-300">
                        AgentForge Real-time Thought Stream
                      </span>
                    </div>
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                    </div>
                  </div>
                  
                  {/* Terminal Log Stream */}
                  <div className="flex-1 p-5 overflow-y-auto bg-black flex flex-col gap-2.5 scrollbar-thin scrollbar-thumb-gray-800">
                    {visibleLogs.map((log, idx) => {
                      const LogIcon = log.icon;
                      return (
                        <motion.div 
                          key={idx}
                          initial={{ opacity: 0, x: -5 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2 }}
                          className={`p-2.5 rounded-xl border border-transparent hover:border-gray-900 transition-colors flex items-start gap-3 ${log.color}`}
                        >
                          <div className="p-1 rounded-md shrink-0 bg-white/5">
                            <LogIcon size={12} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <span className="font-extrabold uppercase tracking-widest text-[9px]">
                                {log.agent}
                              </span>
                              <span className="text-[8px] opacity-40">
                                {((log.time) / 1000).toFixed(1)}s elapsed
                              </span>
                            </div>
                            <p className="text-gray-300 tracking-wide leading-relaxed">
                              {log.message}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                    
                    {/* Live processing cursor if loading is active */}
                    {currentStepIndex < steps.length && (
                      <div className="p-2 flex items-center gap-2 text-teal-500/70 font-bold animate-pulse text-[10px] pl-3">
                        <Loader2 size={12} className="animate-spin" />
                        <span>SYNTHESIZING NEXT LOG NODE...</span>
                      </div>
                    )}
                    
                    <div ref={terminalEndRef} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
