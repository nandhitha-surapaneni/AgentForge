import { useState } from 'react';
import { Code2, Layout, FileCode, Layers, ServerCog, Timer, History as HistoryIcon, Clock, RotateCcw } from 'lucide-react';
import { TabType, ProjectState } from '../../types';
import { CodeWorkspace } from './tabs/CodeWorkspace';
import { LivePreview } from './tabs/LivePreview';
import { DebugWorkspace } from './tabs/DebugWorkspace';
import { motion, AnimatePresence } from 'motion/react';

const tabs = [
  { id: 'code', icon: Code2, label: 'Code Workspace' },
  { id: 'preview', icon: Layout, label: 'Live Preview' },
] as const;

export function CenterPanel({ project }: { project: ProjectState }) {
  const [activeTab, setActiveTab] = useState<TabType>('code');
  const [showVersions, setShowVersions] = useState(false);

  // Mock metrics
  const metrics = [
    { label: 'Files', value: '24', icon: FileCode, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
    { label: 'Components', value: '18', icon: Layers, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-500/10' },
    { label: 'APIs', value: '6', icon: ServerCog, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
    { label: 'Time', value: '41s', icon: Timer, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-500/10' },
  ];

  // Mock versions
  const versions = [
    { id: 'v3', time: 'Just now', desc: 'Added Premium ChatGPT UI' },
    { id: 'v2', time: '10 mins ago', desc: 'Added System Architecture zoom' },
    { id: 'v1', time: '1 hour ago', desc: 'Initial Generation' },
  ];

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-white dark:bg-black transition-colors duration-300 z-10 relative">
      {/* Floating Metrics (Show on completed) */}
      <AnimatePresence>
        {project.status === 'Completed' && (
          <motion.div 
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute top-16 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-gray-200 dark:border-gray-800 p-2 rounded-2xl shadow-xl"
          >
            {metrics.map((m, i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 dark:bg-black border border-gray-100 dark:border-gray-800 rounded-xl">
                <div className={`p-1 rounded-lg ${m.bg} ${m.color}`}>
                  <m.icon size={14} />
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">{m.label}</div>
                  <div className="text-xs font-bold text-gray-900 dark:text-white leading-none">{m.value}</div>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tabs Header */}
      <div className="h-12 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 gap-6 bg-gray-50/80 dark:bg-gray-950/80 shrink-0 backdrop-blur-md">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar h-full">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`relative flex items-center gap-2 text-xs font-bold uppercase tracking-wide h-full px-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'text-gray-900 dark:text-white'
                  : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-300'
              }`}
            >
              <tab.icon size={14} className={activeTab === tab.id ? 'text-teal-600 dark:text-teal-400' : ''} />
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-500 dark:bg-teal-400"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Version History Button */}
        <div className="relative">
          <button 
            onClick={() => setShowVersions(!showVersions)}
            className={`flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors border ${
              showVersions 
                ? 'bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-200 dark:border-teal-500/30' 
                : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            <HistoryIcon size={14} />
            <span className="hidden sm:inline">History</span>
          </button>

          <AnimatePresence>
            {showVersions && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowVersions(false)} />
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-10 w-72 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-2xl z-50 overflow-hidden"
                >
                  <div className="p-3 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-black">
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <Clock size={14} className="text-teal-500" /> Version History
                    </h4>
                  </div>
                  <div className="p-2 space-y-1">
                    {versions.map((v, i) => (
                      <div key={v.id} className="p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group cursor-pointer border border-transparent hover:border-gray-200 dark:hover:border-gray-700 relative flex items-start gap-3">
                        <div className="mt-0.5 w-6 h-6 rounded-full bg-gray-100 dark:bg-black border border-gray-200 dark:border-gray-700 flex items-center justify-center shrink-0 text-[10px] font-bold text-gray-500">
                          {v.id}
                        </div>
                        <div className="flex-1">
                          <div className="text-xs font-bold text-gray-900 dark:text-white mb-0.5">{v.desc}</div>
                          <div className="text-[10px] text-gray-500">{v.time}</div>
                        </div>
                        {i !== 0 && (
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/30 rounded" title="Restore this version">
                            <RotateCcw size={14} />
                          </button>
                        )}
                        {i === 0 && (
                          <span className="text-[10px] font-bold text-teal-500 bg-teal-50 dark:bg-teal-900/30 px-1.5 py-0.5 rounded uppercase">Current</span>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-hidden relative bg-gray-50 dark:bg-[#0a0a0a]">
        {project.status === 'Failed' ? (
          <DebugWorkspace />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {activeTab === 'code' && <CodeWorkspace project={project} />}
              {activeTab === 'preview' && <LivePreview project={project} />}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
