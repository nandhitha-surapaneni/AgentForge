import { useState } from 'react';
import { FileCode2, FolderTree, ChevronRight, ChevronDown, Copy, FileJson, FileType2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectState } from '../../../types';

const mockFiles = [
  { name: 'components', type: 'folder', children: [
    { name: 'Dashboard.tsx', type: 'file', ext: 'tsx' },
    { name: 'StudentProfile.tsx', type: 'file', ext: 'tsx' },
  ]},
  { name: 'pages', type: 'folder', children: [
    { name: 'Home.tsx', type: 'file', ext: 'tsx' },
  ]},
  { name: 'backend', type: 'folder', children: [
    { name: 'api.ts', type: 'file', ext: 'ts' },
  ]},
  { name: 'App.tsx', type: 'file', ext: 'tsx' },
  { name: 'package.json', type: 'file', ext: 'json' },
];

const mockCode: Record<string, string> = {
  'Dashboard.tsx': `import { useState } from 'react';\nimport { motion } from 'motion/react';\n\nexport default function Dashboard() {\n  const [loading, setLoading] = useState(false);\n\n  return (\n    <div className="p-6 bg-gray-50 dark:bg-black min-h-screen">\n      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>\n      <div className="mt-6 grid grid-cols-3 gap-4">\n         {/* Content */}\n      </div>\n    </div>\n  );\n}`,
  'api.ts': `import express from 'express';\nimport { db } from './db';\n\nconst router = express.Router();\n\nrouter.get('/students', async (req, res) => {\n  const students = await db.query('SELECT * FROM students');\n  res.json(students);\n});\n\nexport default router;`,
  'package.json': `{\n  "name": "generated-app",\n  "version": "1.0.0",\n  "dependencies": {\n    "react": "^18.2.0",\n    "react-dom": "^18.2.0",\n    "lucide-react": "^0.260.0"\n  }\n}`
};

export function CodeWorkspace({ project }: { project?: ProjectState }) {
  const filesData = project?.data?.files || {};
  const hasFiles = Object.keys(filesData).length > 0;
  
  const currentFiles = hasFiles ? Object.keys(filesData).map(key => ({
    name: key, type: 'file', ext: key.split('.').pop()
  })) : mockFiles;
  
  const currentCodeMap = hasFiles ? filesData : mockCode;

  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    'components': true,
    'backend': true
  });
  const [activeFile, setActiveFile] = useState(hasFiles ? Object.keys(filesData)[0] : 'Dashboard.tsx');
  const [copied, setCopied] = useState(false);
  const [hoveredLine, setHoveredLine] = useState<number | null>(null);

  const toggleFolder = (name: string) => {
    setExpandedFolders(prev => ({...prev, [name]: !prev[name]}));
  };

  const renderFileIcon = (ext?: string) => {
    if (ext === 'tsx' || ext === 'ts') return <FileType2 size={14} className="text-blue-500 dark:text-blue-400" />;
    if (ext === 'json') return <FileJson size={14} className="text-yellow-500 dark:text-yellow-400" />;
    return <FileCode2 size={14} className="text-gray-400 dark:text-neutral-400" />;
  };

  const currentCode = currentCodeMap[activeFile] || `// Content for ${activeFile}`;
  const codeLines = currentCode.split('\n');

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Simple syntax highlighting for demo purposes
  const highlightCode = (line: string, ext: string) => {
    if (ext === 'json') {
      return line.replace(/"([^"]+)":/g, '<span class="text-blue-500 dark:text-blue-400">"$1"</span>:')
                 .replace(/: "([^"]+)"/g, ': <span class="text-orange-500 dark:text-orange-400">"$1"</span>');
    }
    
    // TS/TSX highlighting
    return line
      .replace(/import|from|export|default|const|let|var|function|return|async|await/g, match => `<span class="text-purple-600 dark:text-purple-400 font-medium">${match}</span>`)
      .replace(/({|}|\[|\]|\(|\))/g, match => `<span class="text-yellow-600 dark:text-yellow-400">${match}</span>`)
      .replace(/<([a-zA-Z0-9]+)/g, match => `<span class="text-emerald-600 dark:text-emerald-400">${match}</span>`)
      .replace(/<\/([a-zA-Z0-9]+)>/g, match => `</<span class="text-emerald-600 dark:text-emerald-400">${match.slice(2, -1)}</span>>`)
      .replace(/className=|size=|value=|onClick=/g, match => `<span class="text-blue-500 dark:text-blue-300">${match}</span>`)
      .replace(/"([^"]+)"/g, match => `<span class="text-orange-600 dark:text-orange-300">${match}</span>`)
      .replace(/'([^']+)'/g, match => `<span class="text-orange-600 dark:text-orange-300">${match}</span>`)
      .replace(/\/\/.*|\/\*[\s\S]*?\*\//g, match => `<span class="text-gray-400 dark:text-gray-500 italic">${match}</span>`);
  };

  return (
    <div className="flex h-full w-full bg-[#f8f9fa] dark:bg-[#1e1e1e] transition-colors duration-300 font-mono text-[13px] border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-2xl">
      {/* File Explorer */}
      <div className="w-48 sm:w-64 border-r border-gray-200 dark:border-[#2d2d2d] bg-[#f3f4f6] dark:bg-[#252526] p-4 flex flex-col gap-2 shrink-0 hidden md:flex">
        <div className="flex items-center justify-between text-gray-500 dark:text-[#cccccc] mb-4 text-xs font-semibold uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <FolderTree size={14} />
            <span>Explorer</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto font-mono text-gray-700 dark:text-[#cccccc] -mx-2">
          {currentFiles.map((item, i) => (
            <div key={i}>
              {item.type === 'folder' ? (
                <div>
                  <button 
                    onClick={() => toggleFolder(item.name)}
                    className="flex items-center gap-1.5 w-full px-2 py-1 hover:bg-gray-200 dark:hover:bg-[#2a2d2e] transition-colors text-left"
                  >
                    {expandedFolders[item.name] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    {item.name}
                  </button>
                  <AnimatePresence>
                    {expandedFolders[item.name] && item.children && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden flex flex-col"
                      >
                        {item.children.map((child, j) => (
                          <button 
                            key={j}
                            onClick={() => setActiveFile(child.name)}
                            className={`flex items-center gap-2 w-full px-2 py-1 pl-6 transition-colors text-left ${
                              activeFile === child.name ? 'text-blue-700 dark:text-white bg-blue-100 dark:bg-[#37373d]' : 'hover:bg-gray-200 dark:hover:bg-[#2a2d2e]'
                            }`}
                          >
                            {renderFileIcon(child.ext)}
                            {child.name}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <button 
                  onClick={() => setActiveFile(item.name)}
                  className={`flex items-center gap-2 w-full px-2 py-1 pl-6 transition-colors text-left ${
                    activeFile === item.name ? 'text-blue-700 dark:text-white bg-blue-100 dark:bg-[#37373d]' : 'hover:bg-gray-200 dark:hover:bg-[#2a2d2e]'
                  }`}
                >
                  {renderFileIcon(item.ext)}
                  {item.name}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Code Editor */}
      <div className="flex-1 bg-white dark:bg-[#1e1e1e] flex flex-col min-w-0">
        {/* Editor Tabs */}
        <div className="flex items-center bg-[#f3f4f6] dark:bg-[#2d2d2d] overflow-x-auto no-scrollbar shrink-0">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#1e1e1e] border-t-2 border-t-blue-500 text-gray-900 dark:text-[#cccccc] min-w-max border-r border-r-gray-200 dark:border-r-[#2d2d2d]">
            {renderFileIcon(activeFile.split('.').pop())}
            {activeFile}
          </div>
          <div className="flex-1"></div>
          <div className="px-4">
             <button 
              onClick={handleCopy}
              className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-[#3c3c3c] text-gray-500 dark:text-[#cccccc] transition-colors"
              title="Copy code"
            >
              {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        {/* Editor Content */}
        <div className="flex-1 overflow-auto py-4 relative group">
          <div className="flex min-w-max">
            {/* Line Numbers */}
            <div className="text-gray-400 dark:text-[#858585] text-right w-12 shrink-0 select-none pr-4">
              {codeLines.map((_, i) => (
                <div key={i} className={`h-6 flex items-center justify-end ${hoveredLine === i ? 'text-gray-900 dark:text-[#c6c6c6]' : ''}`}>
                  {i + 1}
                </div>
              ))}
            </div>
            
            {/* Code */}
            <div className="flex-1 pb-4 relative">
              {/* Highlight active line background */}
              {hoveredLine !== null && (
                <div 
                  className="absolute left-0 right-0 h-6 bg-gray-100 dark:bg-[#282828] pointer-events-none border-y border-gray-200 dark:border-[#3c3c3c]/50" 
                  style={{ top: `${hoveredLine * 24}px` }}
                />
              )}
              
              <div className="relative z-10 text-gray-800 dark:text-[#d4d4d4]">
                {codeLines.map((line, i) => (
                  <div 
                    key={i} 
                    className="h-6 flex items-center px-4 whitespace-pre"
                    onMouseEnter={() => setHoveredLine(i)}
                    onMouseLeave={() => setHoveredLine(null)}
                    dangerouslySetInnerHTML={{ __html: highlightCode(line, activeFile.split('.').pop() || '') }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
