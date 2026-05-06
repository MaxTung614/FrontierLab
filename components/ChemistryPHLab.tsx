import React, { useMemo, useState } from 'react';
import { Header, InfoCard, Button } from './Shared';
import { Beaker, RefreshCw } from 'lucide-react';

export default function ChemistryPHLab() {
  const [acidMl, setAcidMl] = useState(50);
  const [baseMl, setBaseMl] = useState(0);
  const [mixAcid, setMixAcid] = useState(0);
  const [mixBase, setMixBase] = useState(0);

  const totalMix = mixAcid + mixBase;
  const acidityRatio = totalMix === 0 ? 0.5 : mixAcid / totalMix;

  const ph = useMemo(() => {
    const acid = mixAcid;
    const base = mixBase;
    if (acid === 0 && base === 0) return 7;
    if (acid === base) return 7;
    const diff = Math.abs(acid - base);
    const change = Math.min(6.5, diff / 12);
    return acid > base ? 7 - change : 7 + change;
  }, [mixAcid, mixBase]);

  const mixColor = useMemo(() => {
    // 酸性偏红，碱性偏蓝，中性偏绿
    const acidWeight = acidityRatio;
    const r = Math.round(255 * acidWeight + 60 * (1 - acidWeight));
    const g = Math.round(110 + 120 * (1 - Math.abs(acidWeight - 0.5) * 2));
    const b = Math.round(255 * (1 - acidWeight));
    return `rgb(${r}, ${g}, ${b})`;
  }, [acidityRatio]);

  const transferAcid = () => {
    if (acidMl < 5) return;
    setAcidMl((v) => v - 5);
    setMixAcid((v) => v + 5);
  };

  const transferBase = () => {
    if (baseMl < 5) return;
    setBaseMl((v) => v - 5);
    setMixBase((v) => v + 5);
  };

  const refillBase = () => setBaseMl((v) => Math.min(100, v + 10));
  const reset = () => {
    setAcidMl(50);
    setBaseMl(0);
    setMixAcid(0);
    setMixBase(0);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Header
        title="酸碱滴定"
        subtitle="把酸液和碱液一步步倒入同一个烧杯，直观看到颜色和酸碱性变化。"
        tag="基础化学"
        color="pink"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
              <svg viewBox="0 0 760 330" className="w-full h-[290px]">
                {/* 左边酸液烧杯 */}
                <rect x="60" y="60" width="130" height="220" rx="8" fill="none" stroke="#94a3b8" strokeWidth="3" />
                <rect x="60" y={280 - acidMl * 2} width="130" height={acidMl * 2} fill="rgba(244,63,94,0.45)" />
                <text x="74" y="44" fill="#fda4af" fontSize="14">酸液</text>
                <text x="74" y="304" fill="#94a3b8" fontSize="12">剩余 {acidMl} mL</text>

                {/* 右边碱液烧杯 */}
                <rect x="570" y="60" width="130" height="220" rx="8" fill="none" stroke="#94a3b8" strokeWidth="3" />
                <rect x="570" y={280 - baseMl * 2} width="130" height={baseMl * 2} fill="rgba(59,130,246,0.45)" />
                <text x="586" y="44" fill="#93c5fd" fontSize="14">碱液</text>
                <text x="584" y="304" fill="#94a3b8" fontSize="12">剩余 {baseMl} mL</text>

                {/* 中间混合烧杯 */}
                <rect x="300" y="30" width="160" height="250" rx="10" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                {totalMix > 0 && (
                  <rect x="300" y={280 - Math.min(220, totalMix * 1.8)} width="160" height={Math.min(220, totalMix * 1.8)} fill={mixColor} opacity="0.65" />
                )}
                <text x="334" y="18" fill="#cbd5e1" fontSize="14">混合烧杯</text>
                <text x="330" y="304" fill="#94a3b8" fontSize="12">总量 {totalMix} mL</text>

                {/* 倒液提示箭头 */}
                <line x1="200" y1="130" x2="288" y2="130" stroke="#fb7185" strokeWidth="3" />
                <polygon points="288,130 274,122 274,138" fill="#fb7185" />
                <line x1="560" y1="170" x2="472" y2="170" stroke="#60a5fa" strokeWidth="3" />
                <polygon points="472,170 486,162 486,178" fill="#60a5fa" />
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">当前酸碱值</p>
              <p className="text-2xl font-bold text-cyan-400">{ph.toFixed(1)}</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">状态判断</p>
              <p className={`text-lg font-bold ${ph < 6.5 ? 'text-rose-400' : ph > 7.5 ? 'text-blue-400' : 'text-emerald-400'}`}>
                {ph < 6.5 ? '偏酸' : ph > 7.5 ? '偏碱' : '接近中性'}
              </p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">混合观察</p>
              <p className="text-slate-200">{totalMix === 0 ? '还未开始混合' : '颜色正在变化'}</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-white font-bold flex items-center gap-2"><Beaker size={18} /> 操作面板</h3>
            <Button onClick={transferAcid} className="w-full !bg-rose-600 hover:!bg-rose-500">倒入 5mL 酸液</Button>
            <Button onClick={transferBase} className="w-full !bg-blue-600 hover:!bg-blue-500">倒入 5mL 碱液</Button>
            <Button onClick={refillBase} variant="secondary" className="w-full">补充 10mL 碱液</Button>
            <Button onClick={reset} variant="secondary" className="w-full"><RefreshCw size={16} /> 重新实验</Button>
          </div>

          <InfoCard title="看懂这个实验">
            <p>先加酸液时，混合烧杯偏红；逐步加入碱液后，会慢慢接近中性颜色。</p>
            <p>当酸和碱差不多时，酸碱值接近 7，最容易观察到“中和”现象。</p>
          </InfoCard>
        </div>
      </div>
    </div>
  );
}
