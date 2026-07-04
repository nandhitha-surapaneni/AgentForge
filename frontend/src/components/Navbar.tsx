import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TerminalSquare, 
  FolderPlus, 
  History, 
  DownloadCloud, 
  Github,
  Sun,
  Moon,
  X,
  Search,
  Trash2,
  Copy,
  Rocket,
  Share2,
  Code,
  Archive,
  BookOpen,
  LayoutDashboard,
  CheckCircle2
} from 'lucide-react';
import { ProjectState, Theme } from '../types';
import { ModelSelector } from './ModelSelector';

interface NavbarProps {
  project: ProjectState;
  theme: Theme;
  onToggleTheme: () => void;
  history: ProjectState[];
  onLoadProject: (proj: ProjectState) => void;
  onDeleteProject: (id: string) => void;
  onNewProject: () => void;
  selectedModelId: string;
  onSelectModel: (id: string) => void;
  onUpdateProjectStatus?: (status: 'Completed' | 'In Progress') => void;
}

export function Navbar({ 
  project, 
  theme, 
  onToggleTheme, 
  history, 
  onLoadProject, 
  onDeleteProject,
  onNewProject,
  selectedModelId,
  onSelectModel,
  onUpdateProjectStatus
}: NavbarProps) {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isGithubOpen, setIsGithubOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isDeployOpen, setIsDeployOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [historyFilter, setHistoryFilter] = useState<'All' | 'Completed' | 'Failed' | 'In Progress'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [shareCopied, setShareCopied] = useState(false);

  const filteredHistory = history.filter(h => {
    if (historyFilter !== 'All' && h.status !== historyFilter) return false;
    if (searchQuery && !h.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleShare = () => {
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  return (
    <>
      <nav className="h-14 border-b border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-950/50 flex items-center justify-between px-6 shrink-0 sticky top-0 z-40 backdrop-blur-md transition-colors duration-300">
        {/* Left */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-teal-500/20 text-white">
              <TerminalSquare size={18} />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-lg text-gray-900 dark:text-white tracking-tight">AgentForge</span>
              <span className="bg-gray-100 dark:bg-gray-800 text-[10px] px-2 py-0.5 rounded-full text-teal-600 dark:text-teal-400 font-mono border border-teal-500/20">v1.0</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-2 border-l border-gray-200 dark:border-gray-800 pl-4 max-w-[240px] lg:max-w-[320px] shrink-1">
            <span className="text-[10px] uppercase tracking-widest text-gray-400 dark:text-gray-500 font-extrabold shrink-0">Project</span>
            <span className="text-sm text-gray-900 dark:text-white font-semibold bg-gray-50 dark:bg-[#111111] px-2.5 py-1 rounded-lg border border-gray-200/50 dark:border-gray-800/30 truncate" title={project.name}>
              {project.name}
            </span>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* Model Selector */}
          <ModelSelector selectedModelId={selectedModelId} onSelectModel={onSelectModel} align="right" />

          {/* Complete/Reopen Project Button */}
          {project.id !== '0' && onUpdateProjectStatus && (project.status === 'Completed' || project.status === 'In Progress') && (
            <button
              onClick={() => onUpdateProjectStatus(project.status === 'Completed' ? 'In Progress' : 'Completed')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all duration-200 ${
                project.status === 'Completed'
                  ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/20 shadow-sm'
                  : 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 shadow-sm'
              }`}
            >
              <CheckCircle2 size={13} className={project.status === 'Completed' ? 'text-amber-500' : 'text-emerald-500'} />
              <span>{project.status === 'Completed' ? 'Reopen Project' : 'Complete Project'}</span>
            </button>
          )}

          {/* Status Pill */}
          <div className="flex items-center bg-gray-100 dark:bg-gray-900/50 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-800 gap-2">
            <div className={`w-2 h-2 rounded-full ${
              project.status === 'Completed' || project.status === 'Ready' ? 'bg-emerald-400' 
              : project.status === 'In Progress' ? 'bg-amber-400'
              : project.status === 'Generating' ? 'bg-teal-400 animate-pulse' 
              : 'bg-red-400'
            }`} />
            <span className={`text-[11px] font-semibold uppercase tracking-tighter ${
              project.status === 'Completed' || project.status === 'Ready' ? 'text-emerald-600 dark:text-emerald-400' 
              : project.status === 'In Progress' ? 'text-amber-600 dark:text-amber-400'
              : project.status === 'Generating' ? 'text-teal-600 dark:text-teal-400' 
              : 'text-red-600 dark:text-red-400'
            }`}>{project.status}</span>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 border-l border-gray-200 dark:border-gray-800 pl-3 relative">
            <button 
              onClick={onNewProject}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-600 dark:text-teal-400 border border-teal-500/20 text-xs font-bold transition-all mr-1"
              title="Start a New Project"
            >
              <FolderPlus size={14} />
              <span className="hidden lg:inline">New Project</span>
            </button>

            <button 
              onClick={onToggleTheme}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md text-gray-500 dark:text-gray-400 transition-colors"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            
            <button 
              onClick={() => setIsHistoryOpen(true)}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md text-gray-500 dark:text-gray-400 transition-colors"
              title="History"
            >
              <History size={16} />
            </button>
            
            <button 
              onClick={() => setIsExportOpen(!isExportOpen)}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md text-gray-500 dark:text-gray-400 transition-colors"
              title="Export Options"
            >
              <DownloadCloud size={16} />
            </button>

            {/* Export Dropdown */}
            <AnimatePresence>
              {isExportOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsExportOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full right-10 mt-2 w-48 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-xl z-50 overflow-hidden"
                  >
                    <div className="p-1.5 space-y-0.5">
                      <button className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg flex items-center gap-2 transition-colors">
                        <Archive size={14} className="text-teal-500" /> Export ZIP
                      </button>
                      <button className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg flex items-center gap-2 transition-colors">
                        <Github size={14} className="text-gray-900 dark:text-white" /> Push to GitHub
                      </button>
                      <button className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg flex items-center gap-2 transition-colors">
                        <Code size={14} className="text-blue-500" /> Copy Code
                      </button>
                      <button className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg flex items-center gap-2 transition-colors">
                        <BookOpen size={14} className="text-purple-500" /> Download Docs
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <button 
              onClick={handleShare}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md text-gray-500 dark:text-gray-400 transition-colors flex items-center gap-1"
              title="Share Project"
            >
              {shareCopied ? <span className="text-xs font-bold text-teal-500 ml-1">Copied!</span> : <Share2 size={16} />}
            </button>

            {/* Deploy Button */}
            <div className="relative ml-2">
              <button 
                onClick={() => setIsDeployOpen(!isDeployOpen)}
                className="px-3 py-1.5 text-xs font-bold bg-teal-600 hover:bg-teal-500 text-white rounded-lg transition-all flex items-center gap-1.5 shadow-md shadow-teal-500/20"
              >
                <Rocket size={14} />
                Deploy
              </button>
              
              <AnimatePresence>
                {isDeployOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsDeployOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-xl z-50 overflow-hidden"
                    >
                      <div className="p-2 border-b border-gray-100 dark:border-gray-800">
                        <div className="text-xs font-bold text-gray-500 uppercase tracking-wider px-2 py-1">Frontend Only</div>
                      </div>
                      <div className="p-1.5 space-y-0.5">
                        <button className="w-full text-left px-3 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg flex items-center justify-between transition-colors">
                          Vercel
                          <Rocket size={12} className="text-gray-400" />
                        </button>
                        <button className="w-full text-left px-3 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg flex items-center justify-between transition-colors">
                          Netlify
                          <Rocket size={12} className="text-gray-400" />
                        </button>
                        <button className="w-full text-left px-3 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg flex items-center justify-between transition-colors">
                          Render
                          <Rocket size={12} className="text-gray-400" />
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
            
          </div>
        </div>
      </nav>

      {/* History Drawer */}
      <AnimatePresence>
        {isHistoryOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsHistoryOpen(false)}
              className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[340px] bg-white dark:bg-[#0a0a0a] border-r border-gray-200 dark:border-gray-800 z-50 flex flex-col shadow-2xl"
            >
              <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-gray-900/50">
                <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <div className="p-1.5 bg-teal-100 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400 rounded-lg">
                    <History size={16} />
                  </div>
                  Generation History
                </h3>
                <button onClick={() => setIsHistoryOpen(false)} className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg text-gray-500 transition-colors">
                  <X size={16} />
                </button>
              </div>

              <div className="p-4 border-b border-gray-200 dark:border-gray-800 space-y-4">
                <div className="relative group">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-teal-500 transition-colors" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search projects..."
                    className="w-full pl-9 pr-3 py-2 bg-gray-100 dark:bg-gray-900 border border-transparent focus:border-teal-500/50 rounded-xl text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                  {['All', 'Completed', 'In Progress', 'Failed'].map(f => (
                    <button 
                      key={f}
                      onClick={() => setHistoryFilter(f as any)}
                      className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap transition-all font-medium ${
                        historyFilter === f 
                          ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-md' 
                          : 'bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/30 dark:bg-transparent">
                <AnimatePresence>
                  {filteredHistory.map((h, i) => (
                    <motion.div 
                      key={h.id} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: i * 0.05 }}
                      className="p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl group relative shadow-sm hover:shadow-md transition-all hover:border-teal-200 dark:hover:border-teal-500/30 flex flex-col"
                    >
                      {/* Project Thumbnail */}
                      <div className="w-full h-24 mb-3 rounded-lg overflow-hidden bg-gray-100 dark:bg-black border border-gray-200 dark:border-gray-800 relative group-hover:border-teal-200 dark:group-hover:border-teal-500/30 transition-colors">
                         <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-teal-500 to-transparent"></div>
                         <div className="absolute inset-0 flex items-center justify-center text-gray-300 dark:text-gray-800">
                           <LayoutDashboard size={24} />
                         </div>
                         <div className="absolute top-2 left-2 flex gap-1">
                           <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>
                           <div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div>
                           <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
                         </div>
                      </div>

                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2 pr-6">
                          <div>
                            <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">{h.name}</h4>
                            <div className="text-[10px] text-gray-400">{i === 0 ? 'Just now' : '2 hours ago'}</div>
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">
                        {h.prompt}
                      </p>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                          h.status === 'Completed' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20' : 
                          h.status === 'Failed' ? 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-500/20' : 
                          'bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-200 dark:border-teal-500/20'
                        }`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            h.status === 'Completed' ? 'bg-emerald-500' : h.status === 'Failed' ? 'bg-red-500' : 'bg-teal-500'
                          }`} />
                          {h.status}
                        </div>
                      </div>

                      {/* Hover Actions */}
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all flex gap-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm p-1 rounded-lg border border-gray-200 dark:border-gray-800 shadow-sm">
                        <button onClick={() => onLoadProject(h)} className="p-1.5 text-gray-600 dark:text-gray-300 rounded hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-teal-500 transition-colors" title="Open">
                          <FolderPlus size={14} />
                        </button>
                        <button className="p-1.5 text-gray-600 dark:text-gray-300 rounded hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-teal-500 transition-colors" title="Duplicate">
                          <Copy size={14} />
                        </button>
                        <button onClick={() => setDeleteConfirmId(h.id)} className="p-1.5 text-gray-600 dark:text-gray-300 rounded hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-red-500 transition-colors" title="Delete">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {filteredHistory.length === 0 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center text-gray-300 dark:text-gray-700 mb-4 border border-gray-100 dark:border-gray-800">
                      <History size={24} />
                    </div>
                    <div className="text-sm font-bold text-gray-900 dark:text-white mb-1">No projects in generation history yet.</div>
                    <div className="text-xs text-gray-500 max-w-[200px]">Start generating to begin tracking your workspace history.</div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>


      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirmId && (
          <div className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="w-full max-w-sm bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 text-center">
                <div className="w-16 h-16 bg-red-50 dark:bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-100 dark:border-red-500/20">
                  <Trash2 size={28} className="text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Delete Project?</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Are you sure you want to permanently delete this project? This action cannot be undone.
                </p>
              </div>
              <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-950/50 border-t border-gray-200 dark:border-gray-800">
                <button 
                  onClick={() => setDeleteConfirmId(null)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    onDeleteProject(deleteConfirmId);
                    setDeleteConfirmId(null);
                  }}
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-red-500 hover:bg-red-600 text-white transition-colors shadow-lg shadow-red-500/20"
                >
                  Delete Permanently
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* GitHub Export Modal */}
      <AnimatePresence>
        {isGithubOpen && (
          <div className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-gray-950/50">
                <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Github size={18} />
                  Push to GitHub
                </h3>
                <button onClick={() => setIsGithubOpen(false)} className="p-1 hover:bg-gray-200 dark:hover:bg-gray-800 rounded text-gray-500 transition-colors">
                  <X size={16} />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="space-y-3">
                  <button className="w-full py-2.5 bg-gray-900 dark:bg-white text-white dark:text-black rounded-xl text-sm font-bold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                    <Github size={18} /> Continue with GitHub
                  </button>
                  <button className="w-full py-2.5 bg-white dark:bg-gray-900 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                    Continue with Google
                  </button>
                </div>
                
                <div className="h-px bg-gray-200 dark:bg-gray-800 relative">
                  <span className="absolute left-1/2 -translate-x-1/2 -top-2 bg-white dark:bg-gray-900 px-2 text-xs text-gray-400">OR CONFIGURE REPO</span>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Repository Name</label>
                    <input type="text" defaultValue={project.name} className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg p-2 text-sm text-gray-900 dark:text-white focus:border-teal-500 focus:outline-none" />
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Visibility</label>
                      <select className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg p-2 text-sm text-gray-900 dark:text-white focus:border-teal-500 focus:outline-none">
                        <option>Private</option>
                        <option>Public</option>
                      </select>
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Branch</label>
                      <input type="text" defaultValue="main" className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg p-2 text-sm text-gray-900 dark:text-white focus:border-teal-500 focus:outline-none" />
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setIsGithubOpen(false)}
                  className="w-full py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-teal-600/20"
                >
                  Create & Push Repository
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Export ZIP Modal */}
      <AnimatePresence>
        {isExportOpen && (
          <div className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-2xl p-6 text-center"
            >
              <div className="w-12 h-12 bg-teal-100 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <DownloadCloud size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Export Project</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                Download the complete source code as a ZIP file.
              </p>
              <div className="flex gap-3 justify-center">
                <button 
                  onClick={() => setIsExportOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setIsExportOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm font-bold bg-teal-600 hover:bg-teal-500 text-white transition-colors shadow-lg shadow-teal-600/20"
                >
                  Download ZIP
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
