import React, { useState, useEffect, useRef } from 'react';
import { Header, InfoCard, Button } from './Shared';
import { Zap, Share2, Activity, Play, RefreshCw } from 'lucide-react';

interface Signal {
  id: number;
  pos: number; // 0 to 1
  stage: 'dendrite' | 'axon' | 'synapse';
}

export default function BiologyNerveLab() {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [intensity, setIntensity] = useState(50); // Stimulus intensity
  const [frequency, setFrequency] = useState(1); // Hz
  const [isFiring, setIsFiring] = useState(false);
  
  const timerRef = useRef<NodeJS.Timeout>(null);
  const signalIdCounter = useRef(0);

  const triggerSignal = () => {
    const newSignal: Signal = {
      id: signalIdCounter.current++,
      pos: 0,
      stage: 'dendrite'
    };
    setSignals(prev => [...prev, newSignal]);
  };

  useEffect(() => {
    if (isFiring) {
      const interval = 1000 / frequency;
      timerRef.current = setInterval(triggerSignal, interval);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isFiring, frequency]);

  useEffect(() => {
    const animationInterval = setInterval(() => {
      setSignals(prev => 
        prev
          .map(s => {
            const speed = 0.01 + (intensity / 5000);
            const newPos = s.pos + speed;
            let stage: Signal['stage'] = s.stage;
            
            if (newPos < 0.2) stage = 'dendrite';
            else if (newPos < 0.8) stage = 'axon';
            else stage = 'synapse';

            return { ...s, pos: newPos, stage };
          })
          .filter(s => s.pos < 1)
      );
    }, 16);

    return () => clearInterval(animationInterval);
  }, [intensity]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Header 
        title="神经传导" 
        subtitle="观察“信号小光点”在神经元中前进，直观理解神经信息如何传递。"
        tag="生命科学"
        color="rose"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative min-h-[400px] flex items-center justify-center overflow-hidden">
            
            {/* Visual labels */}
            <div className="absolute top-6 left-6 flex gap-6 text-xs font-mono uppercase tracking-[0.2em]">
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-slate-500">树突 (Dendrite)</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></div>
                  <span className="text-slate-500">轴突 (Axon)</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-slate-500">突触 (Synapse)</span>
               </div>
            </div>

            {/* Neuron Visualization */}
            <div className="relative w-full h-full max-w-2xl flex items-center">
               {/* Neuron Structure (Simplified SVG) */}
               <svg viewBox="0 0 600 200" className="w-full h-auto drop-shadow-2xl">
                  {/* Soma (Cell Body) */}
                  <circle cx="100" cy="100" r="40" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                  
                  {/* Dendrites */}
                  {[30, 0, -30].map(angle => (
                    <path 
                      key={angle}
                      d={`M 65 100 L 20 ${100 + angle} Q 10 ${100 + angle + 10} 0 ${100 + angle}`}
                      fill="none" stroke="#334155" strokeWidth="3"
                    />
                  ))}

                  {/* Axon */}
                  <path d="M 140 100 L 500 100" fill="none" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
                  
                  {/* Myelin Sheaths */}
                  {[180, 260, 340, 420].map(x => (
                    <rect key={x} x={x} y="85" width="60" height="30" rx="6" fill="#1e40af/30" stroke="#1e40af/50" strokeWidth="1" />
                  ))}

                  {/* Synaptic Terminals */}
                  <path d="M 500 100 L 580 60 M 500 100 L 580 140" fill="none" stroke="#334155" strokeWidth="4" />
                  <circle cx="585" cy="60" r="8" fill="#1e293b" stroke="#334155" />
                  <circle cx="585" cy="140" r="8" fill="#1e293b" stroke="#334155" />

                  {/* Signals */}
                  {signals.map((s, i) => {
                    let cx = 0;
                    let cy = 100;
                    let size = 4 + (intensity / 25);
                    let color = '#fb7185'; // Axon color default

                    if (s.pos < 0.15) {
                      // Dendrite to Soma
                      cx = 10 + s.pos * 500;
                      cy = 100;
                      color = '#60a5fa';
                    } else if (s.pos < 0.85) {
                      // Axon
                      cx = 100 + s.pos * 480;
                      cy = 100;
                      color = '#fb7185';
                    } else {
                      // Synapse splitting
                      cx = 100 + s.pos * 480;
                      cy = 100 + (s.pos - 0.85) * (i % 2 === 0 ? -200 : 200); // simplified split
                      color = '#a855f7';
                    }
                    
                    // Actual coordinated pos calculation for simplicity
                    const actualX = 20 + s.pos * 560;
                    const jitter = (Math.sin(s.pos * 50) + Math.cos(s.pos * 30)) * 2;
                    
                    return (
                      <g key={s.id}>
                        <circle 
                          cx={actualX} 
                          cy={100 + jitter} 
                          r={size} 
                          fill={s.stage === 'dendrite' ? '#60a5fa' : s.stage === 'axon' ? '#fb7185' : '#a855f7'}
                          className="transition-all duration-75"
                        >
                          <animate attributeName="opacity" values="1;0.5;1" dur="0.2s" repeatCount="indefinite" />
                        </circle>
                        {/* Glow */}
                        <circle 
                          cx={actualX} 
                          cy={100 + jitter} 
                          r={size * 2} 
                          fill={s.stage === 'axon' ? '#fb7185' : '#60a5fa'} 
                          fillOpacity="0.2"
                        />
                      </g>
                    );
                  })}
               </svg>
            </div>

            {/* Stimulus Notification */}
            <div className="absolute bottom-8 flex gap-4">
               <div className="bg-slate-950/80 px-4 py-2 rounded-xl border border-slate-800 backdrop-blur-md flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${isFiring ? 'bg-rose-500 animate-ping' : 'bg-slate-700'}`}></div>
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-widest leading-none">
                    {isFiring ? '正在发放冲动' : '系统就绪'}
                  </span>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm leading-relaxed">
             <InfoCard title="神经元的信息流向">
               神经信号通常按固定方向前进：先到树突，再经过细胞体，最后沿轴突传出去。
             </InfoCard>
             <InfoCard title="强度与频率关系">
               刺激更强时，单位时间里出现的信号点会更多，这就是“频率更高”。
             </InfoCard>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-8">
             <h3 className="text-white font-bold flex items-center gap-2 mb-2">
               <Zap size={20} className="text-rose-400" />
               刺激器控制
             </h3>

             {/* Frequency slider */}
             <div className="space-y-4">
                <div className="flex justify-between items-center text-sm font-medium">
                   <label className="text-slate-300">刺激频率 (Hz)</label>
                   <span className="text-rose-400 font-mono italic">{frequency} 次/秒</span>
                </div>
                <input 
                  type="range" min="0.5" max="10" step="0.5" 
                  value={frequency} 
                  onChange={(e) => setFrequency(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-400"
                />
                <div className="flex justify-between text-xs text-slate-600 font-mono">
                   <span>低频 (0.5Hz)</span>
                   <span>高频 (10Hz)</span>
                </div>
             </div>

             {/* Intensity slider */}
             <div className="space-y-4">
                <div className="flex justify-between items-center text-sm font-medium">
                   <label className="text-slate-300">刺激强度 (幅度)</label>
                   <span className="text-cyan-400 font-mono leading-none">{intensity}%</span>
                </div>
                <input 
                  type="range" min="10" max="100" step="5" 
                  value={intensity} 
                  onChange={(e) => setIntensity(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <div className="flex justify-between text-xs text-slate-600 font-mono">
                   <span>弱</span>
                   <span>强</span>
                </div>
             </div>

             <div className="pt-6 border-t border-slate-800 flex flex-col gap-3">
                <Button 
                  onClick={() => setIsFiring(!isFiring)} 
                  variant="primary" 
                  className={isFiring ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-500/20' : ''}
                >
                  {isFiring ? <RefreshCw className="animate-spin" /> : <Play />}
                  {isFiring ? '停止刺激' : '开启持续刺激'}
                </Button>
                <Button onClick={triggerSignal} variant="secondary">
                   <Zap size={18} />
                  单次信号
                </Button>
             </div>
             
             <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800">
                <h5 className="text-xs font-bold text-slate-400 uppercase mb-2">过程说明</h5>
                <ol className="text-xs text-slate-500 space-y-2 list-decimal ml-4">
                   <li><strong>树突</strong> 接收来自外界的信号。</li>
                   <li><strong>细胞体</strong> 判断是否继续向前传。</li>
                   <li><strong>轴突</strong> 把信号快速送到末端。</li>
                   <li><strong>突触</strong> 把信息交给下一个神经元。</li>
                </ol>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
