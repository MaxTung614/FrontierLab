import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  Atom,
  ClipboardCheck,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  Dna,
  Beaker,
  Rocket,
  Sun,
  Move,
  Thermometer,
  Microscope,
  Share2,
  ShieldAlert,
  FlaskConical,
  Orbit
} from 'lucide-react';
import { useStore } from './src/store';

// --- Code Splitting: Lazy Loading Lab Components ---

// Physics Labs
const PhysicsRefractionLab = lazy(() => import('./components/PhysicsRefractionLab'));
const PhysicsMomentumLab = lazy(() => import('./components/PhysicsMomentumLab'));
const PhysicsProjectileLab = lazy(() => import('./components/PhysicsProjectileLab'));

// Chemistry Labs
const ChemistryAtomLab = lazy(() => import('./components/ChemistryAtomLab'));
const ChemistryPHLab = lazy(() => import('./components/ChemistryPHLab'));
const MoleculeLab = lazy(() => import('./components/MoleculeLab'));

// Biology Labs
const BiologyCellLab = lazy(() => import('./components/BiologyCellLab'));
const BiologyNerveLab = lazy(() => import('./components/BiologyNerveLab'));
const ProteinFoldLab = lazy(() => import('./components/ProteinFoldLab'));

// Frontier / Quantum Labs
// Removed per request

// Advanced Tech
// Removed per request
const QuantumQuiz = lazy(() => import('./components/QuantumQuiz'));

// Loading Placeholder component
const LabLoader = () => (
  <div className="flex flex-col items-center justify-center p-20 space-y-4 animate-in fade-in duration-500">
    <div className="relative">
      <Atom className="text-cyan-500 animate-spin-slow" size={64} />
      <div className="absolute inset-0 bg-cyan-500/20 blur-2xl rounded-full"></div>
    </div>
    <div className="text-cyan-500 font-mono text-sm tracking-widest animate-pulse">
      初始化实验环境...
    </div>
  </div>
);

type Category = 'physics' | 'chemistry' | 'biology' | 'tests';

interface Topic {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  category: Category;
}

const TOPICS: Topic[] = [
  // Physics
  { id: 'refraction', name: '光学折射', icon: <Sun size={20} />, color: 'text-yellow-400', category: 'physics' },
  { id: 'momentum', name: '二维动量守恒', icon: <Move size={20} />, color: 'text-cyan-400', category: 'physics' },
  { id: 'projectile', name: '抛体运动', icon: <Rocket size={20} />, color: 'text-orange-400', category: 'physics' },

  // Chemistry
  { id: 'atom', name: '原子核受力模型', icon: <ShieldAlert size={20} />, color: 'text-blue-400', category: 'chemistry' },
  { id: 'ph', name: '酸碱滴定', icon: <Thermometer size={20} />, color: 'text-pink-400', category: 'chemistry' },
  { id: 'molecule', name: '化学反应速率', icon: <FlaskConical size={20} />, color: 'text-indigo-400', category: 'chemistry' },
  
  // Biology
  { id: 'cell', name: '细胞结构漫游', icon: <Microscope size={20} />, color: 'text-emerald-400', category: 'biology' },
  { id: 'nerve', name: '神经传导', icon: <Share2 size={20} />, color: 'text-rose-400', category: 'biology' },
  { id: 'protein', name: 'DNA复制', icon: <Dna size={20} />, color: 'text-teal-400', category: 'biology' },

  // Tests
  { id: 'quiz', name: '综合测试（18题）', icon: <ClipboardCheck size={20} />, color: 'text-indigo-400', category: 'tests' },
];

const CATEGORIES: {id: Category, label: string, icon: React.ReactNode}[] = [
  { id: 'physics', label: '经典物理', icon: <Orbit size={18} /> },
  { id: 'chemistry', label: '基础化学', icon: <Beaker size={18} /> },
  { id: 'biology', label: '生命科学', icon: <Dna size={18} /> },
  { id: 'tests', label: '测试模块', icon: <ClipboardCheck size={18} /> },
];

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(256);
  const [isResizingSidebar, setIsResizingSidebar] = useState(false);
  const { 
    activeTab, 
    setActiveTab, 
    activeCategory, 
    setActiveCategory, 
    mobileMenuOpen, 
    setMobileMenuOpen 
  } = useStore();

  const handleCategoryChange = (catId: Category) => {
    setActiveCategory(catId);
    const firstTopic = TOPICS.find(t => t.category === catId);
    if (firstTopic) {
      setActiveTab(firstTopic.id);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      // Physics
      case 'refraction': return <PhysicsRefractionLab />;
      case 'momentum': return <PhysicsMomentumLab />;
      case 'projectile': return <PhysicsProjectileLab />;
      
      // Chemistry
      case 'atom': return <ChemistryAtomLab />;
      case 'ph': return <ChemistryPHLab />;
      case 'molecule': return <MoleculeLab />;
      
      // Biology
      case 'cell': return <BiologyCellLab />;
      case 'nerve': return <BiologyNerveLab />;
      case 'protein': return <ProteinFoldLab />;

      // Tests
      case 'quiz': return <QuantumQuiz />;
      
      default: return <PhysicsRefractionLab />;
    }
  };

  useEffect(() => {
    if (!isResizingSidebar) return;

    const onMove = (e: MouseEvent) => {
      const nextWidth = Math.max(220, Math.min(420, e.clientX));
      setSidebarWidth(nextWidth);
    };
    const onUp = () => setIsResizingSidebar(false);

    document.body.style.userSelect = 'none';
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);

    return () => {
      document.body.style.userSelect = '';
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [isResizingSidebar]);

  if (showIntro) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
        <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
              <Atom className="text-cyan-400" size={30} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-wide">FrontierLab 学科互动平台</h1>
              <p className="text-slate-400 text-sm mt-1">经典物理 · 基础化学 · 生命科学 · 测试模块</p>
            </div>
          </div>
          <div className="space-y-3 text-slate-300 leading-relaxed mb-8">
            <p>本项目聚焦 9 个核心小内容：经典物理、基础化学与生命科学各 3 个模块。</p>
            <p>每个小内容对应 2 道测试题，总计 18 题。完成学习后可在测试模块统一检验掌握情况。</p>
          </div>
          <button
            onClick={() => setShowIntro(false)}
            className="w-full md:w-auto px-8 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-colors"
          >
            确认并进入主项目
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500 selection:text-black flex flex-col md:flex-row overflow-hidden text-pretty">
      
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 flex items-center justify-between p-4 bg-slate-900 border-b border-slate-800 z-50">
        <div className="flex items-center gap-2">
          <Atom className="text-cyan-400" size={24} />
          <span className="font-bold text-white tracking-wider uppercase">Frontier<span className="text-cyan-400">Lab</span></span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-300">
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <button
          aria-label="关闭侧边栏"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-x-0 top-16 bottom-0 bg-black/50 backdrop-blur-[1px] z-30 md:hidden"
        />
      )}

      {/* Sidebar Navigation */}
      <nav className={`
        fixed md:relative left-0 top-16 bottom-0 md:top-0 z-40 bg-slate-900 border-r border-slate-800 flex-shrink-0 flex flex-col
        w-[86vw] max-w-[320px] ${sidebarCollapsed ? 'md:w-20' : 'md:w-[var(--sidebar-w)]'} md:max-w-none
        transform transition-all duration-300
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}
      style={{ ['--sidebar-w' as string]: `${sidebarWidth}px` }}
      >
        {/* Sidebar Header */}
        <div className="p-4 hidden md:block relative">
          <div className={`flex items-center gap-3 min-w-0 ${sidebarCollapsed ? 'justify-center' : 'pr-12'}`}>
            <div className="p-2.5 bg-slate-800 rounded-xl border border-slate-700 shadow-lg shadow-cyan-900/20 group">
              <Atom className="text-cyan-400 group-hover:animate-spin-slow transition-transform" size={24} />
            </div>
            <div className={sidebarCollapsed ? 'md:hidden' : ''}>
                <h1 className="font-extrabold text-xl text-white tracking-wider leading-none uppercase">Frontier<span className="text-cyan-400">Lab</span></h1>
                <div className="text-xs text-cyan-500 font-mono mt-1 tracking-widest uppercase opacity-80">前沿实验室</div>
            </div>
          </div>
        </div>

        {/* Desktop floating collapse button */}
        <button
          aria-label={sidebarCollapsed ? '展开侧边栏' : '收起侧边栏'}
          onClick={() => setSidebarCollapsed((v) => !v)}
          className="hidden md:flex items-center justify-center absolute -right-3 top-5 z-50 w-7 h-7 rounded-full bg-slate-800 border border-slate-600 text-slate-200 shadow-lg hover:bg-slate-700 hover:text-white transition-colors"
        >
          {sidebarCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>

        {/* Category Switcher Tabs */}
        <div className={`px-3 mb-4 mt-2 md:mt-0 ${sidebarCollapsed ? 'md:px-2' : 'md:px-4'}`}>
          <div className={`bg-slate-800/60 p-1 rounded-xl flex ${sidebarCollapsed ? 'md:flex-col md:gap-2' : 'gap-1'} border border-slate-700/50 overflow-x-auto no-scrollbar`}>
             {CATEGORIES.map(cat => (
               <button
                 key={cat.id}
                 title={cat.label}
                 onClick={() => handleCategoryChange(cat.id)}
                 className={`flex-none flex flex-col items-center justify-center p-2 min-w-[50px] rounded-lg text-xs font-bold transition-all duration-300 relative overflow-hidden ${
                   activeCategory === cat.id 
                   ? 'bg-gradient-to-br from-slate-700 to-slate-800 text-white shadow-md border border-slate-600' 
                   : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
                 }`}
               >
                 <div className={`mb-1 transition-colors ${activeCategory === cat.id ? 'text-cyan-400' : 'text-slate-500'}`}>{cat.icon}</div>
                 <span className={`scale-90 ${sidebarCollapsed ? 'md:hidden' : ''}`}>{cat.label}</span>
                 {activeCategory === cat.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>}
               </button>
             ))}
          </div>
        </div>
        
        {/* Topic List */}
        <div className={`flex-1 overflow-y-auto py-2 ${sidebarCollapsed ? 'px-2' : 'px-3'} space-y-2 custom-scrollbar`}>
          <div className={`px-2 mb-2 text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 animate-in fade-in slide-in-from-left-2 opacity-70 ${sidebarCollapsed ? 'md:hidden' : ''}`}>
              <span className="w-1 h-1 rounded-full bg-cyan-500"></span>
              领域: {CATEGORIES.find(c => c.id === activeCategory)?.label}
          </div>

          {TOPICS.filter(t => t.category === activeCategory).map(topic => (
            <button
              key={topic.id}
              title={topic.name}
              onClick={() => { setActiveTab(topic.id); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 ${sidebarCollapsed ? 'md:justify-center md:gap-0' : ''} px-3 py-3 rounded-xl text-sm font-medium transition-all group relative overflow-hidden animate-in zoom-in-95 duration-200 ${
                activeTab === topic.id 
                  ? `bg-slate-800 text-white shadow-lg shadow-black/20 ring-1 ring-inset ${topic.color.replace('text', 'ring')} ring-opacity-20` 
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
              }`}
            >
              <span className={`relative z-10 flex-shrink-0 ${activeTab === topic.id ? topic.color : 'text-slate-500 group-hover:text-slate-300'}`}>
                {topic.icon}
              </span>
              <span className={`relative z-10 flex-1 text-left line-clamp-1 ${sidebarCollapsed ? 'md:hidden' : ''}`}>
                {topic.name}
              </span>
              {activeTab === topic.id && <div className={`ml-auto w-1.5 h-1.5 flex-shrink-0 rounded-full ${topic.color.replace('text', 'bg')} shadow-[0_0_8px_currentColor] z-10 ${sidebarCollapsed ? 'md:hidden' : ''}`}></div>}
            </button>
          ))}
          
          {TOPICS.filter(t => t.category === activeCategory).length === 0 && (
             <div className="p-8 text-center text-slate-600 text-sm">
                该分类暂无实验
             </div>
          )}
        </div>

        {/* Footer */}
        <div className={`p-4 border-t border-slate-800 ${sidebarCollapsed ? 'md:hidden' : ''}`}>
           <div className="bg-slate-950 rounded-lg p-3 border border-slate-800">
              <p className="text-xs text-slate-500 leading-relaxed text-center italic">
                 "Imagination is more important than knowledge."
              </p>
           </div>
        </div>

        {/* Desktop resize handle */}
        {!sidebarCollapsed && (
          <button
            aria-label="调整侧栏宽度"
            onMouseDown={() => setIsResizingSidebar(true)}
            className={`hidden md:block absolute top-0 -right-1 h-full w-2 cursor-col-resize bg-transparent hover:bg-cyan-500/30 ${
              isResizingSidebar ? 'bg-cyan-500/40' : ''
            }`}
          />
        )}
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-y-auto overflow-x-hidden bg-slate-950 mt-16 md:mt-0">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black pointer-events-none"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-overlay"></div>
        
        <div className="relative z-10 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto min-h-full">
          <Suspense fallback={<LabLoader />}>
            {renderContent()}
          </Suspense>
        </div>
      </main>
    </div>
  );
}