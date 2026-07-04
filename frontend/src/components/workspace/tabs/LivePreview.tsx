import { useState } from 'react';
import { Monitor, Smartphone, Tablet, RefreshCw, Maximize2, Sparkles, LayoutDashboard, Users, Settings, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { ProjectState } from '../../../types';

type PreviewMode = 'desktop' | 'tablet' | 'mobile';

export function LivePreview({ project }: { project?: ProjectState }) {
  const plannerOutput = project?.data?.planner_output || {};
  const hasData = Object.keys(plannerOutput).length > 0;
  const [mode, setMode] = useState<PreviewMode>('desktop');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getWidth = () => {
    switch(mode) {
      case 'mobile': return 'max-w-[375px]';
      case 'tablet': return 'max-w-[768px]';
      case 'desktop': return 'w-full max-w-full';
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  return (
    <div className="flex flex-col h-full w-full bg-gray-100 dark:bg-[#0a0a0a] transition-colors duration-300">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-white/5 bg-white/50 dark:bg-black/40 backdrop-blur-md">
        <div className="flex items-center gap-1 bg-gray-100 dark:bg-white/5 p-1 rounded-lg border border-gray-200 dark:border-white/5">
          <button 
            onClick={() => setMode('desktop')}
            className={`p-1.5 rounded-md transition-colors ${mode === 'desktop' ? 'bg-white dark:bg-white/10 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-neutral-500 hover:text-gray-900 dark:hover:text-neutral-300'}`}
          >
            <Monitor size={16} />
          </button>
          <button 
            onClick={() => setMode('tablet')}
            className={`p-1.5 rounded-md transition-colors ${mode === 'tablet' ? 'bg-white dark:bg-white/10 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-neutral-500 hover:text-gray-900 dark:hover:text-neutral-300'}`}
          >
            <Tablet size={16} />
          </button>
          <button 
            onClick={() => setMode('mobile')}
            className={`p-1.5 rounded-md transition-colors ${mode === 'mobile' ? 'bg-white dark:bg-white/10 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-neutral-500 hover:text-gray-900 dark:hover:text-neutral-300'}`}
          >
            <Smartphone size={16} />
          </button>
        </div>
        
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-white/5 text-xs text-gray-600 dark:text-neutral-400 font-mono border border-gray-200 dark:border-white/5 shadow-sm">
          localhost:3000
        </div>

        <div className="flex items-center gap-1">
          <button onClick={handleRefresh} className="p-1.5 rounded-md hover:bg-gray-200 dark:hover:bg-white/10 text-gray-500 dark:text-neutral-500 hover:text-gray-900 dark:hover:text-white transition-colors" title="Refresh Preview">
            <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
          </button>
          <button className="p-1.5 rounded-md hover:bg-gray-200 dark:hover:bg-white/10 text-gray-500 dark:text-neutral-500 hover:text-gray-900 dark:hover:text-white transition-colors" title="Fullscreen">
            <Maximize2 size={16} />
          </button>
          <button className="p-1.5 rounded-md hover:bg-gray-200 dark:hover:bg-white/10 text-gray-500 dark:text-neutral-500 hover:text-gray-900 dark:hover:text-white transition-colors" title="Open in new tab">
            <ExternalLink size={16} />
          </button>
        </div>
      </div>

      {/* Preview Container */}
      <div className="flex-1 overflow-auto bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-gray-50/50 dark:bg-black/50 p-4 lg:p-8 flex justify-center items-start">
        <motion.div 
          layout
          className={`h-full min-h-[600px] w-full bg-white dark:bg-gray-950 rounded-xl shadow-2xl overflow-hidden border border-gray-200 dark:border-white/10 ${getWidth()} transition-all duration-300 ease-in-out relative flex flex-col`}
        >
          {/* Fake Browser Header */}
          <div className="h-12 border-b border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-black flex items-center px-4 shrink-0 gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
            </div>
            <div className="flex items-center gap-2 text-gray-400 dark:text-gray-600 hidden sm:flex">
              <ChevronLeft size={16} />
              <ChevronRight size={16} />
            </div>
            <div className="flex-1 max-w-xl mx-auto h-7 bg-white dark:bg-gray-900 rounded-md border border-gray-200 dark:border-gray-800 flex items-center justify-center px-3 text-xs text-gray-500 dark:text-gray-400 font-mono shadow-sm">
              localhost:3000
            </div>
            <div className="w-16 hidden sm:block"></div> {/* Spacer for centering */}
          </div>

          <AnimatePresence>
            {isRefreshing && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm z-50 flex items-center justify-center top-12"
              >
                <RefreshCw size={32} className="text-teal-500 animate-spin" />
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Mock App UI */}
          <div className="flex-1 w-full h-full flex flex-col text-gray-900 dark:text-white">
            {/* Mock Header */}
            <div className="h-14 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 sm:px-6 shrink-0 bg-white dark:bg-gray-900">
              <div className="flex items-center gap-2 font-bold">
                <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center text-white shrink-0">
                  <Sparkles size={16} />
                </div>
                {mode !== 'mobile' && <span className="truncate">{hasData ? project?.name : 'AppForge Demo'}</span>}
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800 border border-gray-300 dark:border-gray-700"></div>
              </div>
            </div>
            
            <div className="flex flex-1 overflow-hidden">
              {/* Mock Sidebar - hidden on mobile */}
              {mode !== 'mobile' && (
                <div className="w-48 sm:w-64 border-r border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 p-4 shrink-0 flex flex-col gap-2">
                  <div className="px-3 py-2 bg-teal-50 dark:bg-teal-500/10 text-teal-700 dark:text-teal-400 rounded-lg text-sm font-medium flex items-center gap-3">
                    <LayoutDashboard size={18} /> Dashboard
                  </div>
                  <div className="px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-sm font-medium flex items-center gap-3 cursor-pointer">
                    <Users size={18} /> Users
                  </div>
                  <div className="px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-sm font-medium flex items-center gap-3 cursor-pointer mt-auto">
                    <Settings size={18} /> Settings
                  </div>
                </div>
              )}
              
              {/* Mock Main Content */}
              <div className="flex-1 p-6 overflow-y-auto bg-white dark:bg-gray-950">
                <h1 className="text-2xl font-bold mb-6">{hasData ? 'App Requirements' : 'Welcome back'}</h1>
                
                {hasData ? (
                  <div className="space-y-6">
                    {plannerOutput.features && Array.isArray(plannerOutput.features) && (
                      <div>
                        <h2 className="text-lg font-semibold mb-3">Features</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {plannerOutput.features.map((feature: any, i: number) => (
                            <div key={i} className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm text-sm">
                              {typeof feature === 'string' ? feature : JSON.stringify(feature)}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {plannerOutput.pages && Array.isArray(plannerOutput.pages) && (
                      <div>
                        <h2 className="text-lg font-semibold mb-3">Pages</h2>
                        <div className="flex flex-wrap gap-2">
                          {plannerOutput.pages.map((page: any, i: number) => (
                            <span key={i} className="px-3 py-1 bg-teal-50 dark:bg-teal-500/10 text-teal-700 dark:text-teal-400 rounded-lg text-sm font-medium">
                              {typeof page === 'string' ? page : JSON.stringify(page)}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                     <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-800 overflow-auto">
                        <pre className="text-xs text-gray-500 dark:text-gray-400">
                          {JSON.stringify(plannerOutput, null, 2)}
                        </pre>
                     </div>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                      {[1,2,3].map(i => (
                        <div key={i} className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                          <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 mb-3"></div>
                          <div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded mb-2"></div>
                          <div className="h-6 w-16 bg-gray-300 dark:bg-gray-700 rounded"></div>
                        </div>
                      ))}
                    </div>
                    <div className="w-full h-64 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 p-6 flex flex-col">
                       <div className="h-5 w-32 bg-gray-200 dark:bg-gray-800 rounded mb-6"></div>
                       <div className="flex-1 flex items-end gap-2 sm:gap-4">
                         {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
                           <div key={i} className="flex-1 bg-teal-500/20 dark:bg-teal-500/30 rounded-t-sm" style={{ height: `${h}%` }}></div>
                         ))}
                       </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
