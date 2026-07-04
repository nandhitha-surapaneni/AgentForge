import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TerminalSquare, Mail, Lock, ArrowRight, Github } from 'lucide-react';

export function AuthPage({ onLogin }: { onLogin: () => void }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex-1 flex items-center justify-center p-4 bg-gray-50 dark:bg-black transition-colors duration-300">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 dark:bg-teal-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/20 rounded-full blur-3xl"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md p-8 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-gray-200 dark:border-gray-800 rounded-2xl shadow-2xl"
      >
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/20 text-white">
            <TerminalSquare size={24} />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-2 tracking-tight">
          {isLogin ? 'Welcome back' : 'Join AgentForge'}
        </h2>
        <p className="text-sm text-center text-gray-500 dark:text-gray-400 mb-8">
          {isLogin ? 'Sign in to access your AI workspace.' : 'Create an account to start building with AI agents.'}
        </p>

        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5 ml-1 uppercase tracking-wide">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="email" 
                required
                className="w-full bg-gray-100 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:border-teal-500/50 transition-colors placeholder:text-gray-400 dark:placeholder:text-gray-600"
                placeholder="you@example.com"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5 ml-1 uppercase tracking-wide">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="password" 
                required
                className="w-full bg-gray-100 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:border-teal-500/50 transition-colors placeholder:text-gray-400 dark:placeholder:text-gray-600"
                placeholder="••••••••"
              />
            </div>
          </div>

          <AnimatePresence>
            {!isLogin && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4">
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5 ml-1 uppercase tracking-wide">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                      type="password" 
                      required={!isLogin}
                      className="w-full bg-gray-100 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:border-teal-500/50 transition-colors placeholder:text-gray-400 dark:placeholder:text-gray-600"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            type="submit"
            className="w-full mt-6 py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-teal-600/20 flex items-center justify-center gap-2 group"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-6 flex items-center gap-4">
          <div className="h-px bg-gray-200 dark:bg-gray-800 flex-1"></div>
          <span className="text-xs text-gray-400 font-medium uppercase tracking-widest">OR</span>
          <div className="h-px bg-gray-200 dark:bg-gray-800 flex-1"></div>
        </div>

        <button 
          onClick={onLogin}
          className="w-full mt-6 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 border border-gray-200 dark:border-gray-700"
        >
          <Github size={18} />
          Continue with GitHub
        </button>

        <p className="mt-8 text-center text-xs text-gray-500 dark:text-gray-400">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-teal-600 dark:text-teal-400 hover:underline font-semibold"
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
