
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MOCK_USERS } from '../constants';
import { CursorPosition } from '../types';
import { askGeminiToRefine } from '../services/geminiService';

interface EditorProps {
  initialContent?: string;
  onContentChange?: (content: string) => void;
}

const Editor: React.FC<EditorProps> = ({ initialContent, onContentChange }) => {
  // Use HTML for the content state to support rich formatting
  const [content, setContent] = useState<string>(initialContent || `<h1>Welcome to SyncPad</h1><p>SyncPad is a next-generation collaborative workspace designed for high-performance teams.</p><h2>Why SyncPad?</h2><ul><li><strong>Real-time Collaboration</strong>: See changes as they happen.</li><li><em>Built-in AI</em>: Refine your writing with Gemini.</li><li><u>Version Control</u>: Never lose a thought.</li></ul><p>Start typing here...</p>`);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [activeCursors, setActiveCursors] = useState<CursorPosition[]>([]);
  const [activeStyles, setActiveStyles] = useState({
    bold: false,
    italic: false,
    underline: false
  });
  const editorRef = useRef<HTMLDivElement>(null);

  // Update internal state if initialContent prop changes (e.g. from templates)
  useEffect(() => {
    if (initialContent) {
      // If it's plain text (like from our templates), wrap it or convert newlines to breaks
      const html = initialContent.startsWith('<') 
        ? initialContent 
        : initialContent.replace(/\n/g, '<br/>');
      setContent(html);
      if (editorRef.current) {
        editorRef.current.innerHTML = html;
      }
    }
  }, [initialContent]);

  // Sync cursor/selection states to highlight toolbar buttons
  const updateActiveStyles = useCallback(() => {
    setActiveStyles({
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline')
    });
  }, []);

  // Simulate other users moving cursors
  useEffect(() => {
    const interval = setInterval(() => {
      const newCursors = MOCK_USERS.slice(1).map(user => ({
        x: 100 + Math.random() * 400,
        y: 100 + Math.random() * 400,
        label: user.name,
        color: user.color
      }));
      setActiveCursors(newCursors);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
    const newContent = e.currentTarget.innerHTML;
    setContent(newContent);
    onContentChange?.(newContent);
    updateActiveStyles();
  };

  const applyFormatting = (e: React.MouseEvent, command: string) => {
    // Prevent button from taking focus away from editor
    e.preventDefault();
    document.execCommand(command, false);
    updateActiveStyles();
    // Re-focus just in case
    editorRef.current?.focus();
  };

  const handleAiRefinement = async () => {
    const selection = window.getSelection()?.toString();
    if (!selection) {
      alert("Please select some text to refine with AI.");
      return;
    }

    setIsAiLoading(true);
    try {
      const refined = await askGeminiToRefine(selection, "Make this more professional and concise.");
      alert(`AI Suggestion:\n\n${refined}`);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#09090b] border border-zinc-800 rounded-xl shadow-2xl overflow-hidden relative">
      {/* Toolbar */}
      <div className="flex items-center gap-2 p-2 border-b border-zinc-800 bg-zinc-900/50">
        <button 
          onMouseDown={(e) => applyFormatting(e, 'bold')}
          className={`w-8 h-8 flex items-center justify-center rounded transition-all font-bold text-sm ${
            activeStyles.bold ? 'bg-indigo-600 text-white' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'
          }`}
        >
          B
        </button>
        <button 
          onMouseDown={(e) => applyFormatting(e, 'italic')}
          className={`w-8 h-8 flex items-center justify-center rounded transition-all italic font-serif text-sm ${
            activeStyles.italic ? 'bg-indigo-600 text-white' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'
          }`}
        >
          I
        </button>
        <button 
          onMouseDown={(e) => applyFormatting(e, 'underline')}
          className={`w-8 h-8 flex items-center justify-center rounded transition-all underline text-sm ${
            activeStyles.underline ? 'bg-indigo-600 text-white' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'
          }`}
        >
          U
        </button>
        <div className="w-[1px] h-4 bg-zinc-800 mx-1" />
        <button 
          onMouseDown={(e) => applyFormatting(e, 'insertUnorderedList')}
          className="w-8 h-8 flex items-center justify-center hover:bg-zinc-800 rounded transition-all text-zinc-400 hover:text-white"
        >
           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
        <div className="flex-1" />
        <button 
          onClick={handleAiRefinement}
          disabled={isAiLoading}
          className="flex items-center gap-2 px-3 py-1.5 bg-indigo-900/30 text-indigo-400 rounded-lg text-sm font-medium hover:bg-indigo-900/50 border border-indigo-800/30 transition-colors disabled:opacity-50"
        >
          {isAiLoading ? (
            <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
          ) : (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L14.85 9.15L22 12L14.85 14.85L12 22L9.15 14.85L2 12L9.15 9.15L12 2Z"></path></svg>
          )}
          AI Refine
        </button>
      </div>

      {/* Canvas Area */}
      <div className="relative flex-1 p-8 overflow-auto bg-[#09090b]">
        {/* Mock Cursors */}
        {activeCursors.map((cursor, idx) => (
          <div 
            key={idx}
            className="absolute z-10 cursor-trail flex flex-col pointer-events-none"
            style={{ left: cursor.x, top: cursor.y }}
          >
            <svg className="w-4 h-4" style={{ color: cursor.color }} fill="currentColor" viewBox="0 0 24 24">
              <path d="M10.3 21.3l-5-16.1 16.1 5-6.1 2.2-5 8.9z"></path>
            </svg>
            <div 
              className="px-2 py-0.5 rounded text-[10px] text-white font-medium whitespace-nowrap mt-1"
              style={{ backgroundColor: cursor.color }}
            >
              {cursor.label}
            </div>
          </div>
        ))}

        <div
          ref={editorRef}
          contentEditable
          onInput={handleInput}
          onSelect={updateActiveStyles}
          onKeyUp={updateActiveStyles}
          onMouseUp={updateActiveStyles}
          dangerouslySetInnerHTML={{ __html: content }}
          suppressContentEditableWarning
          className="min-h-full outline-none prose prose-invert prose-slate max-w-none text-zinc-100 leading-relaxed text-lg"
          style={{ whiteSpace: 'pre-wrap' }}
        />
      </div>
    </div>
  );
};

export default Editor;