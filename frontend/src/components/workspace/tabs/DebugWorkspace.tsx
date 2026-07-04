import { motion } from 'motion/react';
import { ShieldAlert, Bug, RefreshCw, MessageSquare, Play } from 'lucide-react';

export function DebugWorkspace() {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-gray-50 dark:bg-[#0a0a0a] overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="w-20 h-20 bg-red-100 dark:bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-red-200 dark:border-red-500/20 shadow-lg shadow-red-500/10 relative overflow-hidden">
           <div className="absolute inset-0 bg-red-500/10 animate-pulse"></div>
           <Bug size={32} className="text-red-600 dark:text-red-400 relative z-10" />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Build Failed</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 text-sm">
          The Debug Agent has identified a critical issue during compilation.
        </p>

        <div className="bg-white dark:bg-gray-900 border border-red-200 dark:border-red-900/50 rounded-xl p-5 text-left mb-8 shadow-sm">
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold text-sm mb-3 uppercase tracking-wider">
            <ShieldAlert size={16} /> Error Details
          </div>
          <div className="font-mono text-xs text-gray-800 dark:text-gray-300 bg-gray-50 dark:bg-black p-3 rounded-lg border border-gray-100 dark:border-gray-800 overflow-x-auto">
            <span className="text-red-500">Error:</span> Module build failed (from ./node_modules/vite/dist/node/index.js):<br/>
            SyntaxError: /src/App.tsx: Unexpected token (42:15)<br/>
            <br/>
            <span className="text-gray-400">
            40 |   return (<br/>
            41 |     &lt;div className="app"&gt;<br/>
            42 |       &lt;Header /&gt;<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;^
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button className="w-full px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-red-500/20">
            <RefreshCw size={16} /> Auto Fix
          </button>
          <div className="flex gap-3">
            <button className="flex-1 px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
              <Play size={16} /> Retry
            </button>
            <button className="flex-1 px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
              <MessageSquare size={16} /> Ask Debug Agent
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
