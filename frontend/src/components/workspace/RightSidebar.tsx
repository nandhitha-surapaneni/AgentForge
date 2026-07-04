import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PanelRightClose, 
  PanelRight, 
  Send, 
  Terminal, 
  ShieldAlert, 
  User, 
  Loader2, 
  Code2, 
  PenTool, 
  Database, 
  Server, 
  Layers, 
  Cpu, 
  Sparkles, 
  Zap, 
  CheckCircle2 
} from 'lucide-react';
import { ChatMessage } from '../../types';

const SPECIALISTS = [
  {
    id: 'System Architect' as const,
    title: 'System Architect',
    description: 'Architecture decisions, scalability, system design',
    icon: Code2,
    color: 'text-teal-400',
    bg: 'bg-teal-500/10',
    border: 'border-teal-500/20',
    glow: 'shadow-[0_0_15px_rgba(20,184,166,0.25)]',
    accent: 'bg-teal-500',
  },
  {
    id: 'Frontend Expert' as const,
    title: 'Frontend Expert',
    description: 'UI improvements, animations, responsiveness',
    icon: PenTool,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    glow: 'shadow-[0_0_15px_rgba(16,185,129,0.25)]',
    accent: 'bg-emerald-500',
  },
  {
    id: 'Backend Engineer' as const,
    title: 'Backend Engineer',
    description: 'APIs, database, performance metrics',
    icon: Database,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    glow: 'shadow-[0_0_15px_rgba(59,130,246,0.25)]',
    accent: 'bg-blue-500',
  },
  {
    id: 'Deployment Expert' as const,
    title: 'Deployment Expert',
    description: 'CI/CD, hosting, server-side deployment',
    icon: Server,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    glow: 'shadow-[0_0_15px_rgba(245,158,11,0.25)]',
    accent: 'bg-amber-500',
  },
] as const;

// Helper to route simple prompts to the best specialist agent
const routeRequest = (text: string): 'System Architect' | 'Frontend Expert' | 'Backend Engineer' | 'Deployment Expert' => {
  const lower = text.toLowerCase();
  if (
    lower.includes('ui') ||
    lower.includes('ux') ||
    lower.includes('frontend') ||
    lower.includes('css') ||
    lower.includes('tailwind') ||
    lower.includes('design') ||
    lower.includes('animate') ||
    lower.includes('animation') ||
    lower.includes('responsive') ||
    lower.includes('mobile') ||
    lower.includes('color') ||
    lower.includes('theme') ||
    lower.includes('icon') ||
    lower.includes('layout') ||
    lower.includes('component')
  ) {
    return 'Frontend Expert';
  }
  if (
    lower.includes('api') ||
    lower.includes('backend') ||
    lower.includes('database') ||
    lower.includes('db') ||
    lower.includes('firestore') ||
    lower.includes('sql') ||
    lower.includes('express') ||
    lower.includes('server') ||
    lower.includes('route') ||
    lower.includes('endpoint') ||
    lower.includes('query') ||
    lower.includes('performance') ||
    lower.includes('optimize')
  ) {
    return 'Backend Engineer';
  }
  if (
    lower.includes('deploy') ||
    lower.includes('hosting') ||
    lower.includes('host') ||
    lower.includes('cloud run') ||
    lower.includes('firebase deploy') ||
    lower.includes('github') ||
    lower.includes('ci') ||
    lower.includes('cd') ||
    lower.includes('pipeline') ||
    lower.includes('docker') ||
    lower.includes('container') ||
    lower.includes('build')
  ) {
    return 'Deployment Expert';
  }
  return 'System Architect';
};

// Generates contextual smart responses instead of generic ones
const generateSmartResponse = (
  text: string, 
  agent: 'System Architect' | 'Frontend Expert' | 'Backend Engineer' | 'Deployment Expert'
): string => {
  const lower = text.toLowerCase();
  
  if (lower.includes('bug') || lower.includes('error') || lower.includes('fail') || lower.includes('crash')) {
    if (agent === 'System Architect') {
      return `I found 3 potential architectural issues:
1. **State Race Condition**: Active project references may get desynchronized during simultaneous prompt submissions.
2. **Missing Boundary Guard**: The compilation output stream lacks fallback handlers if Vite dependencies fail to load.
3. **Circular Reference**: Potential memory footprint growth in parent-child components communication.`;
    }
    if (agent === 'Frontend Expert') {
      return `I analyzed the UI rendering pipeline and spotted 3 visual/UX bugs:
1. **Layout Shift (CLS)**: The model dropdown is shifting surrounding layout containers upon opening.
2. **Animation Overlap**: Simultaneous micro-interactions on chip selections override entering transitions.
3. **Contrast Deficit**: Color contrast ratio on secondary badges is slightly below standard under the active theme.`;
    }
    if (agent === 'Backend Engineer') {
      return `I found 3 possible backend/data issues:
1. **Lazy Client Instantiation**: SDK clients load at initialization, risking runtime crashes if environment keys are missing.
2. **Missing Pagination**: Large workspace project history is fetched in a single transaction, hurting performance.
3. **Transaction Collisions**: Simultaneous status updates lack locks during parallel save operations.`;
    }
    return `I evaluated the build & hosting metrics and caught 3 deployment bottlenecks:
1. **Bundle Overhead**: Unused lucide-react icons are bundled, increasing cold start response times.
2. **Port Allocation Misalignment**: Container binds are occasionally blocked if the development process isn't cleared.
3. **Caching Underutilization**: Static assets in the server are served without custom caching-control headers.`;
  }

  if (lower.includes('explain') || lower.includes('code') || lower.includes('how does')) {
    if (agent === 'System Architect') {
      return `Here is an architectural breakdown of the workspace structure:
- **Core Orchestrator**: The central layout syncs the global state manager, model selection context, and visual feedback loops.
- **Dynamic Mounting**: Tab workspaces render on-demand to prevent memory footprint inflation.
- **Strict Verification**: Build outputs are gated by automated ts-checking and pre-compile verification protocols.`;
    }
    if (agent === 'Frontend Expert') {
      return `Here is a review of the design and UX implementation:
- **Responsive Architecture**: Flexbox and grid systems auto-scale layouts dynamically from phone views to broad monitors.
- **Visual Rhythm**: High-contrast slate backgrounds are paired with custom teal borders and neon highlights to direct focal interest.
- **Micro-Animations**: Keyframes and framer-motion loops smooth out state transitions and entry animations beautifully.`;
    }
    if (agent === 'Backend Engineer') {
      return `Here is an explanation of the server configuration and data access:
- **Unified Express Middleware**: Configured to serve both custom API endpoints and Vite-compiled single-page applications.
- **Atomic Operations**: History tracking updates are structured as immutable state maps to avoid concurrent write issues.
- **Port-Hardening Protocol**: Port binds are strictly locked to port 3000 as required by the reverse proxy architecture.`;
    }
    return `Here is a summary of the container build and deployment layout:
- **Zero-Downtime Pipeline**: Integrates native Cloud Run containers behind robust nginx routing layers.
- **Optimized ESM/CJS Compilation**: Builds and packages the backend system into a singular, compressed commonjs bundle.
- **Cold-Start Elimination**: External package pruning keeps image footprints minimalist for rapid container starts.`;
  }

  if (lower.includes('ui') || lower.includes('design') || lower.includes('improve') || lower.includes('look')) {
    return `Here are 3 concrete recommendations to enhance your application's user interface:
1. **Aesthetic Depth**: Add glassmorphism blur and subtle transparent borders to sidebar sections.
2. **Staggered Entrances**: Stagger visual cards using spring transitions to make content loading feel premium and fluid.
3. **Typography Rhythm**: Elevate Space Grotesk display headings and use JetBrains Mono exclusively for data readouts.`;
  }

  if (lower.includes('backend') || lower.includes('api') || lower.includes('database') || lower.includes('sql') || lower.includes('firestore')) {
    return `Here are 3 key practices to optimize your backend performance:
1. **On-Demand Hydration**: Avoid loading external client classes until their respective controller actions are invoked.
2. **Idempotency Controls**: Attach tracking IDs to mutation payloads to avoid duplicate writes.
3. **Index Optimization**: Define robust field indexes to handle complex sorting and filtering parameters smoothly.`;
  }

  if (lower.includes('deploy') || lower.includes('host') || lower.includes('run') || lower.includes('live')) {
    return `Here are 3 optimization guidelines for hosting and delivery:
1. **Bundled Server Scripts**: Ensure the production server runs off the optimized \`dist/server.cjs\` bundle.
2. **Clean Environments**: Document and guard all backend secrets securely inside the standard \`.env.example\` manifest.
3. **Asset Compress**: Pre-compress public graphics and leverage client-side lazy-loading vectors.`;
  }

  // Default agent-specific responses
  switch (agent) {
    case 'System Architect':
      return `I've analyzed your project architecture. To build a robust system:
1. Define a clean separation between the client state and server storage schemas.
2. Structure your service modules with clear, modular interface boundaries.
3. Keep the presentation layer pure by delegating complex business workflows to dedicated helper utilities.`;
    case 'Frontend Expert':
      return `Here are some professional frontend tips for this workspace:
1. Leverage custom Tailwind keyframes for ambient neon glow borders.
2. Maintain clean responsive breaks (\`sm:\`, \`md:\`, \`lg:\`) on grid layouts.
3. Never use generic system scrollbars; apply thin custom-color track bars to scrollable divisions.`;
    case 'Backend Engineer':
      return `To ensure high-performance API and database execution:
1. Use transactional mutations for fields that increment or mutate concurrently.
2. Cache slow-moving lookup tables in memory to avoid query overhead.
3. Standardize your Express route responses with structured JSON envelopes.`;
    case 'Deployment Expert':
      return `For stable and quick deployments in Cloud Run:
1. Confirm that your production builds are fully self-contained under the \`dist/\` workspace.
2. Maintain lightweight node_modules by moving development dependencies to \`devDependencies\`.
3. Verify that the production server binds to host \`0.0.0.0\` on port \`3000\`.`;
  }
};

export function RightSidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'agent',
      agentType: 'System Architect',
      content: "I'm your Agent Assistant. Ask me anything about code, bugs, UI, backend, or deployment, and I'll route your request to the right specialist automatically!",
      timestamp: new Date()
    }
  ]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const rawText = textToSend || input;
    if (!rawText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: rawText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Compute active agent handling the message by auto-routing
    const targetAgent = routeRequest(rawText);

    // Simulate smart AI response
    setTimeout(() => {
      const smartContent = generateSmartResponse(rawText, targetAgent);
      const agentMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        agentType: targetAgent,
        content: smartContent,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, agentMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const handleQuickAction = (text: string) => {
    handleSend(text);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getSpecialistDetails = (type?: string) => {
    return SPECIALISTS.find(s => s.id === type) || SPECIALISTS[0];
  };

  return (
    <>
      {/* Collapsed State Toggle */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onClick={() => setIsOpen(true)}
            className="absolute top-4 right-4 z-40 p-2.5 rounded-xl bg-[#0f0f0f] border border-gray-800 text-teal-400 hover:text-[#39FF14] hover:border-teal-500/50 transition-all duration-300 shadow-[0_0_15px_rgba(20,184,166,0.15)] cursor-pointer"
          >
            <PanelRight size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Sidebar Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 350, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="h-full border-l border-gray-800 bg-black flex flex-col shrink-0 relative z-30 shadow-2xl"
          >
            {/* Header section */}
            <div className="p-4 border-b border-gray-800/80 bg-[#070707] sticky top-0 z-10 flex justify-between items-center">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#39FF14]">
                <Layers size={15} className="animate-pulse" />
                Agent Assistant
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-gray-900 text-gray-500 hover:text-white transition-colors cursor-pointer"
              >
                <PanelRightClose size={16} />
              </button>
            </div>

            {/* Chat Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-5 scrollbar-thin scrollbar-thumb-gray-800 pb-8 bg-[#030303]">
              {messages.map((msg) => {
                const specDetails = getSpecialistDetails(msg.agentType);
                const MsgIcon = msg.role === 'agent' ? specDetails.icon : User;
                
                return (
                  <motion.div 
                    key={msg.id} 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div className={`flex items-center gap-2 mb-1 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                        msg.role === 'agent' 
                          ? `${specDetails.bg} ${specDetails.color} border-teal-500/20` 
                          : 'bg-gray-900 text-gray-400 border-gray-800'
                      }`}>
                        <MsgIcon size={12} />
                      </div>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                        {msg.role === 'agent' ? 'Agent Assistant' : 'You'}
                      </span>
                    </div>
                    
                    <div className={`relative max-w-[88%] p-3.5 rounded-2xl text-[13px] leading-relaxed shadow-lg ${
                      msg.role === 'agent' 
                        ? 'bg-[#0f0f0f] border border-gray-850 text-gray-300 rounded-tl-sm' 
                        : 'bg-teal-600 border border-teal-500 text-white rounded-tr-sm'
                    }`}>
                      {/* Dynamic Smart Label for Simple Mode Routing */}
                      {msg.role === 'agent' && msg.agentType && msg.id !== '1' && (
                        <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b border-gray-850 text-[10px] font-extrabold text-[#39FF14]">
                          <Cpu size={11} className="animate-pulse" />
                          <span>Handled by: {msg.agentType}</span>
                        </div>
                      )}

                      <div className="whitespace-pre-wrap">{msg.content}</div>
                      
                      <div className={`absolute -bottom-5 text-[9px] text-gray-500 ${
                        msg.role === 'user' ? 'right-1' : 'left-1'
                      }`}>
                        {formatTime(msg.timestamp)}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              
              {/* Typing Indicator */}
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="flex flex-col items-start"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 border bg-teal-500/10 text-teal-400 border-teal-500/20">
                      <Cpu size={12} className="animate-pulse text-[#39FF14]" />
                    </div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      Agent Assistant
                    </span>
                  </div>
                  <div className="bg-[#0f0f0f] border border-gray-850 rounded-2xl rounded-tl-sm p-3.5 max-w-[85%] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-[#39FF14] rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-[#39FF14] rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-[#39FF14] rounded-full animate-bounce" />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick Actions & Input Box */}
            <div className="p-4 bg-[#070707] border-t border-gray-800/80 backdrop-blur-xl shrink-0">
              {/* Quick Actions Panel */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                <button 
                  onClick={() => handleQuickAction('Explain Code')} 
                  disabled={isTyping}
                  className="text-[11px] px-2.5 py-1.5 rounded-lg bg-black border border-gray-800 text-gray-400 hover:text-teal-400 hover:border-teal-500/50 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Terminal size={11} className="text-teal-400" /> Explain Code
                </button>
                <button 
                  onClick={() => handleQuickAction('Find Bugs')} 
                  disabled={isTyping}
                  className="text-[11px] px-2.5 py-1.5 rounded-lg bg-black border border-gray-800 text-gray-400 hover:text-teal-400 hover:border-teal-500/50 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <ShieldAlert size={11} className="text-[#39FF14]" /> Find Bugs
                </button>
                <button 
                  onClick={() => handleQuickAction('Improve UI')} 
                  disabled={isTyping}
                  className="text-[11px] px-2.5 py-1.5 rounded-lg bg-black border border-gray-800 text-gray-400 hover:text-teal-400 hover:border-teal-500/50 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Sparkles size={11} className="text-emerald-400" /> Improve UI
                </button>
                <button 
                  onClick={() => handleQuickAction('Optimize Backend')} 
                  disabled={isTyping}
                  className="text-[11px] px-2.5 py-1.5 rounded-lg bg-black border border-gray-800 text-gray-400 hover:text-teal-400 hover:border-teal-500/50 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Zap size={11} className="text-blue-400" /> Optimize Backend
                </button>
              </div>
              
              <div className="relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask Agent Assistant anything about code, bugs, UI, backend..."
                  className="w-full bg-black border border-gray-800 focus:border-teal-500/80 rounded-xl p-3 text-sm min-h-[95px] pb-11 focus:outline-none focus:ring-1 focus:ring-teal-500/30 placeholder:text-gray-600 resize-none text-gray-100 transition-all"
                />
                
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between">
                  <div>
                    {isTyping ? (
                      <div className="text-[11px] text-gray-500 flex items-center gap-1.5 mr-2 animate-pulse">
                        <Loader2 size={12} className="animate-spin text-teal-400" />
                        Routing analysis...
                      </div>
                    ) : (
                      <span className="text-[9px] text-gray-600">
                        Press Enter to send
                      </span>
                    )}
                  </div>

                  <button 
                    onClick={() => handleSend()}
                    disabled={!input.trim() || isTyping}
                    className="p-2 text-white bg-teal-600 hover:bg-teal-500 disabled:opacity-40 rounded-lg transition-all duration-200 shadow-md flex items-center justify-center cursor-pointer"
                    title="Ask Agent"
                  >
                    <Send size={15} className={input.trim() && !isTyping ? "translate-x-0.5 -translate-y-0.5 transition-transform" : ""} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

