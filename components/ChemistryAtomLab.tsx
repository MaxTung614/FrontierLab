import React, { useMemo, useState } from 'react';
import { Header, InfoCard } from './Shared';

export default function ChemistryAtomLab() {
  const [protons, setProtons] = useState(20);
  const [neutrons, setNeutrons] = useState(20);
  const [radius, setRadius] = useState(4);

  const model = useMemo(() => {
    const strongForce = (protons + neutrons) * 1.4;
    const coulombRepulsion = (protons * (protons - 1)) / Math.max(radius * 2, 1);
    const stability = strongForce - coulombRepulsion;
    return { strongForce, coulombRepulsion, stability };
  }, [protons, neutrons, radius]);

  const particles = useMemo(() => {
    const arr: Array<{ x: number; y: number; type: 'p' | 'n' }> = [];
    const total = Math.min(120, protons + neutrons);
    for (let i = 0; i < total; i += 1) {
      const t = (i / total) * Math.PI * 2;
      const r = 24 + (i % 7) * 6;
      arr.push({
        x: 160 + Math.cos(t * 2.3) * r,
        y: 150 + Math.sin(t * 1.7) * r,
        type: i < protons ? 'p' : 'n'
      });
    }
    return arr;
  }, [protons, neutrons]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Header
        title="原子核受力模型"
        subtitle="用可视化方式观察“把核子拉在一起的作用”和“把质子推开的作用”谁更强。"
        tag="基础化学"
        color="blue"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-hidden">
              <svg viewBox="0 0 700 320" className="w-full h-[260px]">
                <circle cx="160" cy="150" r="110" fill="none" stroke="#334155" strokeWidth="2" />
                {particles.map((p, i) => (
                  <circle key={i} cx={p.x} cy={p.y} r="6" fill={p.type === 'p' ? '#fb7185' : '#94a3b8'} />
                ))}

                <rect x="330" y="70" width="320" height="28" fill="#111827" stroke="#334155" />
                <rect x="330" y="70" width={Math.min(320, (model.strongForce / (model.strongForce + model.coulombRepulsion + 1e-6)) * 320)} height="28" fill="#10b981" />
                <text x="334" y="88" fill="#d1d5db" fontSize="12">强相互作用</text>

                <rect x="330" y="124" width="320" height="28" fill="#111827" stroke="#334155" />
                <rect x="330" y="124" width={Math.min(320, (model.coulombRepulsion / (model.strongForce + model.coulombRepulsion + 1e-6)) * 320)} height="28" fill="#ef4444" />
                <text x="334" y="142" fill="#d1d5db" fontSize="12">库仑斥力</text>

                <text x="330" y="194" fill="#94a3b8" fontSize="13">稳定性判断：{model.stability >= 0 ? '更稳定' : '不太稳定'}</text>
                <text x="330" y="220" fill="#94a3b8" fontSize="13">质子 {protons} / 中子 {neutrons} / 核大小 {radius}</text>
              </svg>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-sm">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                <p className="text-slate-500 text-xs mb-1">拉在一起的作用</p>
                <p className="text-emerald-400 text-xl font-bold">{model.strongForce.toFixed(2)}</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                <p className="text-slate-500 text-xs mb-1">互相排斥的作用</p>
                <p className="text-rose-400 text-xl font-bold">{model.coulombRepulsion.toFixed(2)}</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                <p className="text-slate-500 text-xs mb-1">整体稳定程度</p>
                <p className={`text-xl font-bold ${model.stability >= 0 ? 'text-cyan-400' : 'text-red-400'}`}>
                  {model.stability.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          <InfoCard title="模型说明">
            <p>该模型用于教学演示，不是完整核物理精确计算。</p>
            <p>绿色条更高时，原子核通常更稳；红色条更高时，更容易不稳定。</p>
          </InfoCard>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div>
              <div className="flex justify-between mb-2 text-sm">
                <label className="text-slate-300">质子数量</label>
                <span className="text-rose-400 font-mono">{protons}</span>
              </div>
              <input type="range" min="2" max="92" value={protons} onChange={(e) => setProtons(Number(e.target.value))} className="w-full accent-rose-500" />
            </div>
            <div>
              <div className="flex justify-between mb-2 text-sm">
                <label className="text-slate-300">中子数量</label>
                <span className="text-slate-300 font-mono">{neutrons}</span>
              </div>
              <input type="range" min="2" max="150" value={neutrons} onChange={(e) => setNeutrons(Number(e.target.value))} className="w-full accent-cyan-500" />
            </div>
            <div>
              <div className="flex justify-between mb-2 text-sm">
                <label className="text-slate-300">核大小</label>
                <span className="text-blue-400 font-mono">{radius}</span>
              </div>
              <input type="range" min="1" max="10" value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="w-full accent-blue-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
