
import React, { useState, useEffect } from 'react';
import Editor from './components/Editor';
import { MOCK_USERS, VERSION_HISTORY, SHORTCUTS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'editor'>('landing');
  const [status, setStatus] = useState('All changes saved');
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [isTemplatesOpen, setIsTemplatesOpen] = useState(false);
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [editorContent, setEditorContent] = useState<string | undefined>(undefined);

  const handleOpenEditor = (content?: string) => {
    setEditorContent(content);
    setView('editor');
    setIsTemplatesOpen(false);
    setIsFeaturesOpen(false);
  };

  const featureCards = [
    {
      title: 'Real-time CRDT Engine',
      description: 'Experience conflict-free synchronization powered by advanced Replicated Data Types. No locking, no data loss.',
      icon: (
        <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      techTag: 'Zero Latency'
    },
    {
      title: 'Contextual Gemini AI',
      description: 'Deep integration with Gemini-3-Flash for semantic refinements, code generation, and tone adjustments.',
      icon: (
        <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.642.321a6 6 0 01-3.86.517l-2.388-.477a2 2 0 00-1.022.547l-1.168 1.168a2 2 0 00.566 3.401l4.7 1.175a2 2 0 00.97 0l4.7-1.175a2 2 0 00.566-3.401l-1.168-1.168z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      techTag: 'LLM Powered'
    },
    {
      title: 'Granular History',
      description: 'Every keystroke is a transaction. Navigate through time with surgical precision using our Git-like history layer.',
      icon: (
        <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      techTag: 'Immutable'
    },
    {
      title: '60FPS Performance',
      description: 'Optimized DOM orchestration ensures buttery smooth editing even in massive documents with hundreds of users.',
      icon: (
        <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      techTag: 'Performance'
    }
  ];

  const templates = [
    {
      id: 'eng-spec',
      title: 'Engineering Spec',
      description: 'Technical blueprint for new features and systems.',
      icon: (
        <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      content: `# Engineering Spec: [Feature Title]\n\n## Overview\nHigh-level summary of the proposed changes.\n\n## Goals\n- Primary objective 1\n- Performance target 2\n\n## Technical Design\n### Data Model\n[Define structures here]\n\n### API Interface\n\`GET /v1/feature\`\n\n## Security Considerations\n[List risks and mitigations]`
    },
    {
      id: 'meeting-notes',
      title: 'Meeting Notes',
      description: 'Capture decisions, attendees, and next steps.',
      icon: (
        <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      content: `# Team Sync: [Date]\n\n## Attendees\n- @Alex\n- @Casey\n\n## Agenda\n1. Review Q3 metrics\n2. Discuss blocker on API migration\n\n## Key Decisions\n- [DECISION] Postpone feature X to next sprint.\n\n## Action Items\n- [ ] @Alex: Update documentation\n- [ ] @Casey: Refactor storage layer`
    },
    {
      id: 'roadmap',
      title: 'Product Roadmap',
      description: 'Strategic planning and timeline for releases.',
      icon: (
        <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      content: `# Roadmap 2024\n\n## Q1: Foundation\n- Core sync engine stabilization\n- Basic rich-text features\n\n## Q2: Intelligence\n- Gemini AI integration\n- Automated summary tools\n\n## Q3: Collaboration\n- Public sharing links\n- Advanced permissions management`
    }
  ];

  const pricingTiers = [
    {
      name: 'Starter',
      price: billingCycle === 'monthly' ? '$0' : '$0',
      description: 'Perfect for side projects and learning.',
      features: ['Up to 3 collaborators', 'Real-time sync', 'Basic version history', '1GB storage'],
      buttonText: 'Get Started',
      highlighted: false
    },
    {
      name: 'Pro',
      price: billingCycle === 'monthly' ? '$12' : '$10',
      description: 'The sweet spot for professional teams.',
      features: ['Unlimited collaborators', 'Advanced Gemini AI assists', 'Full version history', 'Priority support', 'Team workspace'],
      buttonText: 'Try Pro Free',
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Mission-critical scale and security.',
      features: ['SSO & SAML', 'Custom data retention', 'Dedicated account manager', 'On-premise options'],
      buttonText: 'Contact Sales',
      highlighted: false
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#09090b] text-zinc-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#09090b]/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setView('landing')}
          >
            <div className="w-8 h-8 bg-zinc-100 rounded-lg flex items-center justify-center text-black font-bold group-hover:scale-105 transition-transform">S</div>
            <span className="font-bold text-xl tracking-tight text-white">SyncPad</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <button 
              onClick={() => setIsFeaturesOpen(true)}
              className="hover:text-white transition-colors"
            >
              Features
            </button>
            <button 
              onClick={() => setIsTemplatesOpen(true)}
              className="hover:text-white transition-colors"
            >
              Templates
            </button>
            <button 
              onClick={() => setIsPricingOpen(true)}
              className="hover:text-white transition-colors"
            >
              Pricing
            </button>
          </div>

          <div className="flex items-center gap-4">
            {view === 'editor' ? (
              <>
                <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-green-900/30 text-green-400 rounded-full text-xs font-medium border border-green-800/50">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  Live: 3 editing
                </div>
                <button 
                  onClick={() => setView('landing')}
                  className="px-4 py-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 group/back"
                >
                  <svg className="w-4 h-4 transition-transform group-hover/back:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                  </svg>
                  Exit Editor
                </button>
              </>
            ) : (
              <button 
                onClick={() => handleOpenEditor()}
                className="px-5 py-2 bg-zinc-100 text-black rounded-full text-sm font-semibold hover:bg-white transition-all shadow-sm active:scale-95"
              >
                Get Started
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="flex-1 pt-16 flex flex-col">
        {view === 'landing' ? (
          <section className="flex-1 flex flex-col items-center justify-center px-6 py-20">
            {/* Hero */}
            <div className="max-w-4xl text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900/30 text-indigo-300 text-xs font-bold mb-6 border border-indigo-800/50 uppercase tracking-widest">
                Real-time Sync Engine v2.0
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
                Where high-performance <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">teams write code.</span>
              </h1>
              <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-10">
                Experience the world's fastest collaborative rich-text editor. 
                Built for builders, optimized for speed, and enhanced by Gemini AI.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={() => handleOpenEditor()}
                  className="w-full sm:w-auto px-8 py-4 bg-zinc-100 text-black rounded-xl text-lg font-bold hover:bg-white transition-all shadow-xl shadow-indigo-500/10"
                >
                  Open Sandbox Editor
                </button>
                <button 
                  onClick={() => setIsTemplatesOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 bg-zinc-900 text-white border border-zinc-800 rounded-xl text-lg font-bold hover:bg-zinc-800 transition-all"
                >
                  Browse Templates
                </button>
              </div>
            </div>

            {/* Preview Section */}
            <div className="w-full max-w-6xl mt-8 rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden bg-zinc-950 group">
              <div className="bg-zinc-900/50 px-4 py-2 border-b border-zinc-800 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-zinc-700" />
                  <div className="w-3 h-3 rounded-full bg-zinc-700" />
                  <div className="w-3 h-3 rounded-full bg-zinc-700" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-3 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-[10px] text-zinc-500 font-mono">syncpad.io/untitled-doc</div>
                </div>
                <div className="w-12" />
              </div>
              <div className="p-8 h-[400px] overflow-hidden opacity-80 group-hover:opacity-100 transition-opacity">
                 <Editor />
              </div>
            </div>
          </section>
        ) : (
          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar Left: Navigation/Docs */}
            <aside className="hidden lg:flex flex-col w-64 border-r border-zinc-800 bg-[#09090b] p-6 gap-8">
              <div>
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">Version History</h3>
                <div className="space-y-4">
                  {VERSION_HISTORY.map(v => (
                    <div key={v.id} className="group cursor-pointer">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-semibold text-zinc-200 group-hover:text-indigo-400">{v.author}</span>
                        <span className="text-[10px] text-zinc-500">{v.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <p className="text-xs text-zinc-500 line-clamp-1">{v.changes}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">Keyboard Shortcuts</h3>
                <div className="space-y-3">
                  {SHORTCUTS.map(s => (
                    <div key={s.action} className="flex justify-between items-center">
                      <span className="text-xs text-zinc-400">{s.action}</span>
                      <kbd className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-[10px] text-zinc-500 font-mono">{s.key}</kbd>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* Editor Workspace */}
            <div className="flex-1 flex flex-col bg-zinc-900/20 p-4 lg:p-10 overflow-hidden">
               <div className="max-w-4xl w-full mx-auto flex-1 flex flex-col gap-4">
                  <div className="flex items-center justify-between px-2">
                    <input 
                      type="text" 
                      defaultValue="SyncPad Document" 
                      className="bg-transparent text-xl font-bold text-white border-none outline-none hover:bg-zinc-800/50 px-2 py-1 rounded transition-all w-full max-w-md"
                    />
                    <div className="flex -space-x-2">
                      {MOCK_USERS.map(user => (
                        <div 
                          key={user.id} 
                          title={user.name}
                          className="w-8 h-8 rounded-full border-2 border-[#09090b] flex items-center justify-center text-[10px] text-white font-bold cursor-help"
                          style={{ backgroundColor: user.color }}
                        >
                          {user.name.charAt(0)}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1 min-h-0">
                    <Editor initialContent={editorContent} />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 px-2">
                    <div className="flex items-center gap-4">
                      <span>Live Stats</span>
                      <span>UTF-8 Optimized</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                      {status}
                    </div>
                  </div>
               </div>
            </div>
          </div>
        )}
      </main>

      {/* Features Modal */}
      {isFeaturesOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-zinc-900 w-full max-w-5xl rounded-3xl shadow-2xl border border-zinc-800 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-8 py-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
              <div>
                <h2 className="text-2xl font-bold text-white">Advanced Features</h2>
                <p className="text-sm text-zinc-400">The technical foundation of real-time collaboration.</p>
              </div>
              <button 
                onClick={() => setIsFeaturesOpen(false)}
                className="p-2 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-white"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            
            <div className="flex-1 overflow-auto p-8 lg:p-12 bg-zinc-900">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {featureCards.map((feat) => (
                  <div key={feat.title} className="flex gap-6 group">
                    <div className="flex-shrink-0 w-14 h-14 bg-zinc-800 rounded-2xl flex items-center justify-center group-hover:bg-zinc-700 transition-colors">
                      {feat.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-zinc-100 group-hover:text-indigo-400 transition-colors">{feat.title}</h3>
                        <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest bg-zinc-800 text-zinc-500 group-hover:bg-indigo-900 group-hover:text-indigo-300 transition-colors">
                          {feat.techTag}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-16 p-8 rounded-3xl bg-indigo-600 text-white flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-2">Ready to ship faster?</h3>
                  <p className="text-indigo-100 text-sm max-w-md leading-relaxed">
                    Join over 2,000+ teams using SyncPad to build high-performance products together.
                  </p>
                </div>
                <button 
                  onClick={() => handleOpenEditor()}
                  className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition-all shadow-xl active:scale-95"
                >
                  Start Creating Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Templates Modal */}
      {isTemplatesOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-zinc-900 w-full max-w-4xl rounded-3xl shadow-2xl border border-zinc-800 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-8 py-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
              <h2 className="text-2xl font-bold text-white">Start with a template</h2>
              <button 
                onClick={() => setIsTemplatesOpen(false)}
                className="p-2 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-white"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            
            <div className="flex-1 overflow-auto p-8 lg:p-12 bg-zinc-900">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {templates.map((template) => (
                  <div 
                    key={template.id}
                    className="group p-6 rounded-2xl border border-zinc-800 bg-zinc-950 hover:border-indigo-600 hover:shadow-xl transition-all flex flex-col cursor-pointer"
                    onClick={() => handleOpenEditor(template.content)}
                  >
                    <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center mb-6 group-hover:bg-indigo-900/30 transition-colors">
                      {template.icon}
                    </div>
                    <h3 className="text-lg font-bold text-zinc-100 mb-2 group-hover:text-indigo-400">{template.title}</h3>
                    <p className="text-sm text-zinc-500 leading-relaxed mb-6 flex-1">
                      {template.description}
                    </p>
                    <button className="w-full py-3 bg-zinc-900 text-zinc-300 rounded-xl text-sm font-bold group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      Use Template
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pricing Modal */}
      {isPricingOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-zinc-900 w-full max-w-5xl rounded-3xl shadow-2xl border border-zinc-800 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-8 py-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
              <h2 className="text-2xl font-bold text-white">Choose your plan</h2>
              <button 
                onClick={() => setIsPricingOpen(false)}
                className="p-2 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-white"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            
            <div className="flex-1 overflow-auto p-8 lg:p-12 bg-zinc-900">
              <div className="flex flex-col items-center mb-12">
                <div className="flex items-center bg-zinc-800 p-1 rounded-xl">
                  <button 
                    onClick={() => setBillingCycle('monthly')}
                    className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${billingCycle === 'monthly' ? 'bg-zinc-100 text-black' : 'text-zinc-500 hover:text-white'}`}
                  >
                    Monthly
                  </button>
                  <button 
                    onClick={() => setBillingCycle('yearly')}
                    className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${billingCycle === 'yearly' ? 'bg-zinc-100 text-black' : 'text-zinc-500 hover:text-white'}`}
                  >
                    Yearly <span className="text-[10px] text-indigo-400 ml-1 font-black">SAVE 20%</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {pricingTiers.map((tier) => (
                  <div 
                    key={tier.name}
                    className={`relative p-8 rounded-2xl border transition-all flex flex-col ${
                      tier.highlighted 
                        ? 'border-indigo-600 shadow-xl ring-4 ring-indigo-900/20 bg-zinc-950' 
                        : 'border-zinc-800 bg-zinc-950 hover:border-zinc-700'
                    }`}
                  >
                    {tier.highlighted && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest">
                        Developer Choice
                      </span>
                    )}
                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-white mb-2">{tier.name}</h3>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black text-white">{tier.price}</span>
                        {tier.price !== 'Custom' && tier.price !== '$0' && (
                          <span className="text-zinc-500 text-sm font-medium">/mo</span>
                        )}
                      </div>
                      <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                        {tier.description}
                      </p>
                    </div>
                    
                    <ul className="space-y-4 mb-8 flex-1">
                      {tier.features.map(feat => (
                        <li key={feat} className="flex items-start gap-3 text-sm text-zinc-400">
                          <svg className="w-5 h-5 text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                          </svg>
                          {feat}
                        </li>
                      ))}
                    </ul>

                    <button className={`w-full py-4 rounded-xl font-bold transition-all ${
                      tier.highlighted 
                        ? 'bg-zinc-100 text-black hover:bg-white shadow-lg' 
                        : 'bg-zinc-800 text-white hover:bg-zinc-700 border border-zinc-700'
                    }`}>
                      {tier.buttonText}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      {view === 'landing' && (
        <footer className="py-12 px-6 border-t border-zinc-800 bg-[#09090b]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-zinc-500 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-zinc-800 rounded flex items-center justify-center text-white font-bold text-[10px]">S</div>
              <span className="font-semibold text-white">SyncPad</span>
              <span className="ml-2">© 2024. All rights reserved.</span>
            </div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">GitHub</a>
              <a href="#" className="hover:text-white">Twitter</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;