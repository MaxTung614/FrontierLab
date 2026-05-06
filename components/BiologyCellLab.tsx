import React, { useMemo, useState } from 'react';
import { Header, InfoCard } from './Shared';
import { Microscope, Zap, Database, Shield, Activity, Sun } from 'lucide-react';

const ORGANELLES = [
  { 
    id: 'nucleus', 
    name: '细胞核 (Nucleus)', 
    icon: <Database className="text-blue-400" />, 
    color: 'border-blue-500/50', 
    bg: 'bg-blue-500/10',
    description: '细胞的控制中心，含有遗传物质DNA。负责协调细胞活动，如生长、代谢和繁殖。',
    function: '存储遗传信息，控制蛋白质合成。'
  },
  { 
    id: 'mitochondria', 
    name: '线粒体 (Mitochondria)', 
    icon: <Zap className="text-yellow-400" />, 
    color: 'border-yellow-500/50', 
    bg: 'bg-yellow-500/10',
    description: '细胞的“发电厂”。通过细胞呼吸作用将养分转化为化学能ATP，为生命活动提供能量。',
    function: '能量转换，ATP合成。'
  },
  { 
    id: 'membrane', 
    name: '细胞膜 (Cell Membrane)', 
    icon: <Shield className="text-cyan-400" />, 
    color: 'border-cyan-500/50', 
    bg: 'bg-cyan-500/10',
    description: '包裹在细胞表面的薄膜。具有选择透过性，控制物质进出细胞，维持内环境稳定。',
    function: '保护支撑，物质交换。'
  },
  { 
    id: 'ribosome', 
    name: '核糖体 (Ribosome)', 
    icon: <Sun className="text-rose-400" />, 
    color: 'border-rose-500/50', 
    bg: 'bg-rose-500/10',
    description: '颗粒状的小结构。根据DNA的指令，将氨基酸组装成蛋白质。',
    function: '蛋白质合成工厂。'
  },
  { 
    id: 'lysosome', 
    name: '溶酶体 (Lysosome)', 
    icon: <Activity className="text-emerald-400" />, 
    color: 'border-emerald-500/50', 
    bg: 'bg-emerald-500/10',
    description: '含有多种水解酶。负责分解老化的细胞器、摄入的异物，是细胞内的“清洁工”。',
    function: '细胞内消化，废物处理。'
  },
];

export default function BiologyCellLab() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const ribosomeDots = useMemo(
    () => Array.from({ length: 12 }).map((_, i) => ({ top: 20 + ((i * 13) % 60), left: 22 + ((i * 17) % 56), delay: i * 0.05 })),
    []
  );

  const selected = ORGANELLES.find(o => o.id === selectedId);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Header 
        title="细胞结构漫游" 
        subtitle="通过交互式细胞模型，点击不同细胞器，完成一次细胞内部结构漫游。"
        tag="生命科学"
        color="green"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative min-h-[500px] flex items-center justify-center overflow-hidden">
            
            {/* Cell Background Pattern */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
               <div className="h-full w-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[size:20px_20px]"></div>
            </div>

            {/* Simplified Cell Model */}
            <div className="relative w-full max-w-md aspect-square bg-slate-950/40 rounded-full border-4 border-slate-700/50 shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] flex items-center justify-center p-8">
               {/* Plasma Membrane highlight */}
               <div 
                 onClick={() => setSelectedId('membrane')}
                 className={`absolute inset-0 rounded-full border-4 transition-all duration-300 cursor-pointer ${selectedId === 'membrane' ? 'border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.4)]' : 'border-transparent hover:border-slate-600'}`}
               ></div>

               {/* Cytoplasm Background */}
               <div className="absolute inset-4 rounded-full bg-slate-400/5 backdrop-blur-sm pointer-events-none"></div>

               {/* Nucleus */}
               <div 
                 onClick={(e) => { e.stopPropagation(); setSelectedId('nucleus'); }}
                 className={`relative z-10 w-24 h-24 bg-blue-500/20 border-2 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${selectedId === 'nucleus' ? 'border-blue-400 scale-110 shadow-lg' : 'border-blue-900/40 hover:scale-105'}`}
               >
                  <div className="w-16 h-16 bg-blue-400/10 rounded-full border border-blue-400/20 flex items-center justify-center">
                    <Database size={24} className={selectedId === 'nucleus' ? 'text-blue-400 animate-pulse' : 'text-blue-900'} />
                  </div>
               </div>

               {/* Mitochondria */}
               <div 
                 onClick={(e) => { e.stopPropagation(); setSelectedId('mitochondria'); }}
                 className={`absolute top-1/4 right-1/4 w-12 h-8 bg-yellow-500/20 border rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${selectedId === 'mitochondria' ? 'border-yellow-400 scale-125 rotate-12' : 'border-yellow-900/30 hover:scale-110'}`}
               >
                 <Zap size={14} className={selectedId === 'mitochondria' ? 'text-yellow-400 animate-pulse shadow-[0_0_10px_orange]' : 'text-yellow-900'} />
               </div>

               {/* Second Mitochondria */}
               <div 
                 onClick={(e) => { e.stopPropagation(); setSelectedId('mitochondria'); }}
                 className={`absolute bottom-1/4 left-1/4 w-12 h-8 bg-yellow-500/20 border rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${selectedId === 'mitochondria' ? 'border-yellow-400 scale-125 -rotate-45' : 'border-yellow-900/30 hover:scale-110'}`}
               >
                 <Zap size={14} className={selectedId === 'mitochondria' ? 'text-yellow-400 animate-pulse' : 'text-yellow-900'} />
               </div>

               {/* Ribosomes (small dots) */}
               {ribosomeDots.map((dot, i) => (
                 <div 
                   key={i}
                   onClick={(e) => { e.stopPropagation(); setSelectedId('ribosome'); }}
                   className={`absolute w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${selectedId === 'ribosome' ? 'bg-rose-400 scale-150' : 'bg-slate-700 hover:bg-slate-500'}`}
                   style={{ 
                     top: `${dot.top}%`, 
                     left: `${dot.left}%`,
                     transitionDelay: `${dot.delay}s`
                   }}
                 />
               ))}

               {/* Lysosome */}
               <div 
                 onClick={(e) => { e.stopPropagation(); setSelectedId('lysosome'); }}
                 className={`absolute top-1/3 left-1/5 w-10 h-10 bg-emerald-500/10 border-2 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${selectedId === 'lysosome' ? 'border-emerald-400 scale-110 shadow-lg' : 'border-emerald-900/30 hover:scale-105'}`}
               >
                  <Activity size={16} className={selectedId === 'lysosome' ? 'text-emerald-400 animate-pulse' : 'text-emerald-900'} />
               </div>
            </div>

            {/* Hint overlay */}
            {!selectedId && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-sm animate-bounce">
                点击细胞结构开始探索
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <InfoCard title="细胞理论">
               你可以把细胞看成“一个微型城市”：不同结构做不同工作，合作完成生命活动。
             </InfoCard>
             <InfoCard title="动能转换示例">
               <strong>线粒体</strong> 负责提供能量，<strong>核糖体</strong> 使用这份能量来制造蛋白质，两者像“发电站+工厂”。
             </InfoCard>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-1 overflow-hidden shadow-xl">
             <div className="p-6">
                <h3 className="text-white font-bold flex items-center gap-2 mb-4">
                  <Microscope size={20} className="text-emerald-400" />
                  结构目录
                </h3>
                <div className="space-y-2">
                   {ORGANELLES.map(organelle => (
                     <button
                       key={organelle.id}
                       onClick={() => setSelectedId(organelle.id)}
                       className={`w-full text-left p-4 rounded-2xl transition-all border flex items-center gap-4 group ${
                         selectedId === organelle.id 
                         ? `${organelle.bg} ${organelle.color} border-current shadow-lg` 
                         : 'bg-transparent border-transparent text-slate-400 hover:bg-slate-800/50'
                       }`}
                     >
                        <div className={`p-2 rounded-lg transition-colors ${selectedId === organelle.id ? 'bg-slate-950' : 'bg-slate-800 group-hover:bg-slate-700'}`}>
                           {organelle.icon}
                        </div>
                        <div>
                           <div className={`text-sm font-bold ${selectedId === organelle.id ? 'text-white' : ''}`}>{organelle.name.split(' (')[0]}</div>
                           <div className="text-xs opacity-60 uppercase font-mono tracking-wider">{organelle.name.split(' (')[1].replace(')', '')}</div>
                        </div>
                     </button>
                   ))}
                </div>
             </div>

             {/* Detail Panel */}
             <div className={`transition-all duration-500 ease-in-out ${selected ? 'max-h-[500px] opacity-100 border-t border-slate-800' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                <div className="p-6 space-y-4">
                   <div className="space-y-1">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">核心描述</h4>
                      <p className="text-sm text-slate-300 leading-relaxed italic">“{selected?.description}”</p>
                   </div>
                   <div className="space-y-1">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">主要功能</h4>
                      <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-3 text-sm text-white font-medium">
                         {selected?.function}
                      </div>
                   </div>
                   <div className="flex justify-end pt-2">
                      <button 
                        onClick={() => setSelectedId(null)}
                        className="text-xs font-bold text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-widest"
                      >
                        收起详情
                      </button>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
