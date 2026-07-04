import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { MainWorkspace } from './components/MainWorkspace';
import { AuthPage } from './components/AuthPage';
import { GenerationLoading } from './components/GenerationLoading';
import { AppState, ProjectState, Theme } from './types';
import { generateProjectName } from './utils/naming';
import { motion, AnimatePresence } from 'motion/react';
import { FolderPlus, CheckCircle2 } from 'lucide-react';

// Mock initial history
const mockHistory: ProjectState[] = [
  { id: '1', name: 'Placement Tracker Pro', prompt: 'Build a placement tracker with student dashboard and recruiter tools.', status: 'Completed', timestamp: new Date(Date.now() - 7200000) },
  { id: '2', name: 'E-Commerce Platform', prompt: 'Build a shop with catalog and checkout.', status: 'Failed', timestamp: new Date(Date.now() - 86400000) },
];

export default function App() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [appState, setAppState] = useState<AppState>(() => {
    const isAuth = localStorage.getItem('agentforge_authenticated') === 'true';
    return isAuth ? 'landing' : 'auth';
  });
  const [project, setProject] = useState<ProjectState>({
    id: '0',
    name: 'Untitled Project',
    prompt: '',
    status: 'Ready',
    timestamp: new Date()
  });

  // Persisted Model Selection
  const [selectedModelId, setSelectedModelId] = useState<string>(() => {
    return localStorage.getItem('agentforge_selected_model') || 'groq';
  });

  // Persisted Generation History
  const [history, setHistory] = useState<ProjectState[]>(() => {
    const saved = localStorage.getItem('agentforge_history');
    if (saved !== null) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.map((p: any) => ({ ...p, timestamp: new Date(p.timestamp) }));
        }
      } catch (e) {
        console.error('Error parsing agentforge_history:', e);
      }
    }
    // Seed initial mock history so it resides in localStorage and can be deleted permanently
    try {
      localStorage.setItem('agentforge_history', JSON.stringify(mockHistory));
    } catch (e) {
      console.error('Error saving initial mock history:', e);
    }
    return mockHistory;
  });

  // Modal control for New Project confirmation
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);

  // Modal control for Close/Completion confirmation when closing/switching projects
  const [pendingAction, setPendingAction] = useState<{ type: 'new' } | { type: 'load'; project: ProjectState } | null>(null);

  // Sync theme to document element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('agentforge_history', JSON.stringify(history));
  }, [history]);

  // Save model selection to localStorage
  useEffect(() => {
    localStorage.setItem('agentforge_selected_model', selectedModelId);
  }, [selectedModelId]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleLogin = () => {
    localStorage.setItem('agentforge_authenticated', 'true');
    setAppState('landing');
  };

  const handleGenerate = async (promptText: string) => {
    console.log("App handleGenerate called with promptText:", promptText);
  const newName = generateProjectName(promptText);

  const newProject = {
    id: Date.now().toString(),
    name: newName,
    prompt: promptText,
    status: 'Generating',
    timestamp: new Date()
  };

  setProject(newProject);
  setAppState('generating');

  try {
    console.log("Sending prompt to backend...");
    console.log("Before fetch executes");

    const response = await fetch("http://127.0.0.1:8000/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: promptText
      })
    });

    if (!response.ok) {
      throw new Error("Backend error");
    }
    console.log("After fetch executes, response status:", response.status);

    const data = await response.json();
    console.log(data);

    setTimeout(() => {
      handleGenerationComplete(data);
    }, 1500);

  } catch (error) {
    console.error("Generation failed:", error);
    alert("Backend connection failed.");
    setAppState("landing");
  }
};

  const handleGenerationComplete = (data?: any) => {
    // If project was just created, it might not have the updated prompt in the state yet, but handleGenerate calls setProject(newProject) synchronously before fetch.
    setProject(prev => {
      const inProgressProject: ProjectState = { ...prev, status: 'In Progress', timestamp: new Date(), data };
      setHistory(prevHistory => {
        // Find if it exists in history and replace it, otherwise unshift
        const exists = prevHistory.some(p => p.id === inProgressProject.id);
        if (exists) {
          return prevHistory.map(p => p.id === inProgressProject.id ? inProgressProject : p);
        }
        return [inProgressProject, ...prevHistory];
      });
      return inProgressProject;
    });
    setAppState('workspace');
  };

  const updateProjectStatus = (status: 'Completed' | 'In Progress') => {
    const updated = { ...project, status };
    setProject(updated);
    setHistory(prev => prev.map(p => p.id === project.id ? { ...p, status } : p));
  };

  const handleConfirmComplete = (isComplete: boolean) => {
    const finalStatus = isComplete ? 'Completed' : 'In Progress';
    
    // Update active project state if it is currently selected (though we are switching away, it keeps state robust)
    const updatedProject = { ...project, status: finalStatus };
    setProject(updatedProject);

    // Update in history list
    setHistory(prev => prev.map(p => p.id === project.id ? { ...p, status: finalStatus } : p));
    
    // Proceed with the pending action
    if (pendingAction?.type === 'new') {
      confirmNewProject();
    } else if (pendingAction?.type === 'load') {
      setProject(pendingAction.project);
      setAppState('workspace');
    }
    setPendingAction(null);
  };

  const loadProject = (proj: ProjectState) => {
    // If we have an active project that is in progress, intercept and ask if complete
    if (project.id !== '0' && project.id !== proj.id && project.status !== 'Completed') {
      setPendingAction({ type: 'load', project: proj });
    } else {
      setProject(proj);
      setAppState('workspace');
    }
  };

  const deleteProject = (id: string) => {
    setHistory(prev => {
      const updated = prev.filter(p => p.id !== id);
      try {
        localStorage.setItem('agentforge_history', JSON.stringify(updated));
      } catch (e) {
        console.error('Error saving history on deletion:', e);
      }
      return updated;
    });

    // Clean up any potential other storage keys associated with this project
    try {
      localStorage.removeItem(`agentforge_project_${id}`);
      localStorage.removeItem(`agentforge_code_${id}`);
      localStorage.removeItem(`agentforge_chat_${id}`);
      localStorage.removeItem(`agentforge_messages_${id}`);
      localStorage.removeItem(`agentforge_preview_${id}`);
      localStorage.removeItem(`agentforge_logs_${id}`);
    } catch (e) {
      console.error('Error removing project-specific items:', e);
    }

    // If deleted project is currently active, clear it and return to landing page
    if (project.id === id) {
      setProject({
        id: '0',
        name: 'Untitled Project',
        prompt: '',
        status: 'Ready',
        timestamp: new Date()
      });
      setAppState('landing');
    }
  };

  const handleNewProjectClick = () => {
    // Ask if current project is complete before starting a new one
    if (project.id !== '0' && project.status !== 'Completed') {
      setPendingAction({ type: 'new' });
    } else if (project.prompt.trim() !== '' || project.id !== '0') {
      setShowNewProjectModal(true);
    } else {
      confirmNewProject();
    }
  };

  const confirmNewProject = () => {
    setProject({
      id: '0',
      name: 'Untitled Project',
      prompt: '',
      status: 'Ready',
      timestamp: new Date()
    });
    setAppState('landing');
    setShowNewProjectModal(false);
  };

  return (
    <div className={`flex flex-col h-screen w-full bg-[#fbfbfb] dark:bg-black text-gray-900 dark:text-gray-300 font-sans overflow-hidden selection:bg-teal-500/30 transition-colors duration-300`}>
      {appState !== 'auth' && (
        <Navbar 
          project={project} 
          theme={theme} 
          onToggleTheme={toggleTheme}
          history={history}
          onLoadProject={loadProject}
          onDeleteProject={deleteProject}
          onNewProject={handleNewProjectClick}
          selectedModelId={selectedModelId}
          onSelectModel={setSelectedModelId}
          onUpdateProjectStatus={updateProjectStatus}
        />
      )}
      
      {appState === 'auth' && <AuthPage onLogin={handleLogin} />}
      {appState === 'landing' && (
        <LandingPage 
          onGenerate={handleGenerate} 
          selectedModelId={selectedModelId}
          onSelectModel={setSelectedModelId}
        />
      )}
      {appState === 'generating' && <GenerationLoading onComplete={handleGenerationComplete} />}
      {appState === 'workspace' && (
        <div key={project.id} className="flex-1 flex overflow-hidden">
          <MainWorkspace project={project} />
        </div>
      )}

      {/* New Project Confirmation Modal */}
      <AnimatePresence>
        {showNewProjectModal && (
          <div className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="w-full max-w-sm bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 text-center">
                <div className="w-14 h-14 bg-teal-50 dark:bg-teal-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-teal-100 dark:border-teal-500/20">
                  <FolderPlus size={24} className="text-teal-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Start New Project?</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Your current project progress will be lost unless saved. Are you sure you want to proceed?
                </p>
              </div>
              <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-950/50 border-t border-gray-200 dark:border-gray-800">
                <button 
                  onClick={() => setShowNewProjectModal(false)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmNewProject}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-500 text-white transition-colors shadow-lg shadow-teal-500/20"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Complete Project Confirmation Modal before closing */}
      <AnimatePresence>
        {pendingAction && (
          <div className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="w-full max-w-md bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="p-6">
                <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100 dark:border-emerald-500/20">
                  <CheckCircle2 size={24} className="text-emerald-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white text-center mb-2">Is "{project.name}" Complete?</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6">
                  You are about to close this project. Marking it as complete helps organize your history and track your achievements.
                </p>
                
                <div className="space-y-2.5">
                  <button 
                    onClick={() => handleConfirmComplete(true)}
                    className="w-full py-3 px-4 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 size={14} />
                    Yes, Mark as Complete & Proceed
                  </button>
                  <button 
                    onClick={() => handleConfirmComplete(false)}
                    className="w-full py-3 px-4 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transition-colors cursor-pointer"
                  >
                    No, Keep In Progress & Proceed
                  </button>
                  <button 
                    onClick={() => setPendingAction(null)}
                    className="w-full py-2.5 rounded-xl text-xs font-medium text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
