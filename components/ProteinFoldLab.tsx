import React, { useEffect, useMemo, useState } from 'react';
import { Header, InfoCard, Button } from './Shared';
import { Play, Pause, RotateCcw } from 'lucide-react';

type Stage = {
  id: number;
  title: string;
  desc: string;
  tip: string;
};

const STAGES: Stage[] = [
  {
    id: 0,
    title: '第1步：打开双链',
    desc: '复制前先把两条旧链分开，形成可复制区域。',
    tip: '像拉开拉链一样，先打开再复制。'
  },
  {
    id: 1,
    title: '第2步：找到配对碱基',
    desc: '环境中的碱基会按配对规则靠近模板链。',
    tip: '不是随便拼，而是按规则一一对应。'
  },
  {
    id: 2,
    title: '第3步：延伸新链',
    desc: '复制酶沿着模板向前移动，把新链一段段补齐。',
    tip: '复制不是一下完成，是沿着方向推进。'
  },
  {
    id: 3,
    title: '第4步：形成两条新双链',
    desc: '最后得到两条双链，每条都含一条旧链和一条新链。',
    tip: '这就是“旧链带新链”的核心概念。'
  }
];

const TEMPLATE = 'ATCGTACGATCGTACG';
const pairOf = (b: string) => (b === 'A' ? 'T' : b === 'T' ? 'A' : b === 'C' ? 'G' : 'C');

export default function ProteinFoldLab() {
  const [stage, setStage] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setPhase((v) => (v + 1) % 300), 40);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setStage((s) => {
        if (s >= STAGES.length - 1) {
          setAutoPlay(false);
          return s;
        }
        return s + 1;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const stageData = STAGES[stage];

  const openGap = useMemo(() => {
    if (stage === 0) return 30 + (phase % 80) * 0.8;
    if (stage === 1) return 95;
    if (stage === 2) return 110;
    return 120;
  }, [stage, phase]);

  const pairedCount = useMemo(() => {
    if (stage === 0) return 0;
    if (stage === 1) return 6 + (phase % 40) / 6;
    if (stage === 2) return 10 + (phase % 80) / 5;
    return TEMPLATE.length;
  }, [stage, phase]);

  const intPaired = Math.min(TEMPLATE.length, Math.floor(pairedCount));

  const resetAll = () => {
    setAutoPlay(false);
    setStage(0);
    setPhase(0);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Header
        title="DNA复制"
        subtitle="把复制过程拆成4个清晰步骤，每一步都能“看见正在发生什么”。"
        tag="生命科学"
        color="teal"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-hidden">
              <svg viewBox="0 0 760 320" className="w-full h-[280px]">
                <text x="26" y="30" fill="#e2e8f0" fontSize="16">{stageData.title}</text>
                <text x="26" y="52" fill="#94a3b8" fontSize="13">{stageData.desc}</text>

                {/* 主复制区 */}
                {Array.from({ length: TEMPLATE.length }).map((_, i) => {
                  const x = 50 + i * 40;
                  const topY = 160 - openGap / 2 + Math.sin((i + phase * 0.02) * 0.5) * 2;
                  const bottomY = 160 + openGap / 2 + Math.cos((i + phase * 0.02) * 0.5) * 2;
                  const base = TEMPLATE[i];
                  const pair = pairOf(base);
                  const isPaired = i < intPaired;
                  const showFloating = stage === 1 && i >= intPaired && i < intPaired + 4;

                  return (
                    <g key={`bp-${i}`}>
                      <circle cx={x} cy={topY} r="7" fill="#22d3ee" />
                      <text x={x - 3.5} y={topY + 4} fill="#0f172a" fontSize="10" fontWeight="700">{base}</text>
                      <circle cx={x} cy={bottomY} r="7" fill="#fb7185" />
                      <text x={x - 3.5} y={bottomY + 4} fill="#0f172a" fontSize="10" fontWeight="700">{pair}</text>

                      {stage === 0 && (
                        <line x1={x} y1={topY + 8} x2={x} y2={bottomY - 8} stroke="#334155" strokeWidth="2" />
                      )}

                      {isPaired && stage >= 1 && (
                        <>
                          <line x1={x - 10} y1={topY + 12} x2={x - 10} y2={bottomY - 12} stroke="#e2e8f0" strokeWidth="2" />
                          <line x1={x + 10} y1={topY + 12} x2={x + 10} y2={bottomY - 12} stroke="#cbd5e1" strokeWidth="2" />
                        </>
                      )}

                      {showFloating && (
                        <g>
                          <circle cx={x} cy={110 - ((phase + i * 4) % 30)} r="5" fill="#fde68a" />
                          <text x={x - 2.5} y={112 - ((phase + i * 4) % 30)} fill="#1f2937" fontSize="8">{pair}</text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* 复制酶指示 */}
                {stage >= 2 && stage < 3 && (
                  <g>
                    <rect x={42 + intPaired * 40} y="134" width="22" height="52" rx="6" fill="#10b981" />
                    <text x={34 + intPaired * 40} y="126" fill="#34d399" fontSize="10">复制酶</text>
                  </g>
                )}

                {/* 最终分离成两条新双链 */}
                {stage === 3 && (
                  <g>
                    <rect x="42" y="78" width="280" height="24" fill="rgba(34,211,238,0.12)" stroke="#22d3ee" />
                    <rect x="438" y="218" width="280" height="24" fill="rgba(251,113,133,0.12)" stroke="#fb7185" />
                    <text x="50" y="72" fill="#67e8f9" fontSize="11">双链 A（旧+新）</text>
                    <text x="446" y="214" fill="#fda4af" fontSize="11">双链 B（旧+新）</text>
                  </g>
                )}

                <text x="26" y="290" fill="#94a3b8" fontSize="12">当前进度：{stage + 1} / 4</text>
                <text x="150" y="290" fill="#cbd5e1" fontSize="12">{stageData.tip}</text>
              </svg>
            </div>
          </div>

          <InfoCard title="一步话理解">
            <p>{stageData.tip}</p>
          </InfoCard>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-white font-bold">步骤导航</h3>
            {STAGES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setStage(idx)}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  idx === stage ? 'border-cyan-400 bg-cyan-500/10 text-cyan-300' : 'border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {s.title}
              </button>
            ))}

            <div className="flex gap-2 pt-2">
              <Button variant="secondary" onClick={() => setStage((v) => Math.max(0, v - 1))}>上一步</Button>
              <Button onClick={() => setStage((v) => Math.min(STAGES.length - 1, v + 1))}>下一步</Button>
            </div>

            <div className="flex gap-2">
              <Button onClick={() => setAutoPlay((v) => !v)} className="flex-1">
                {autoPlay ? <Pause size={16} /> : <Play size={16} />}
                {autoPlay ? '暂停演示' : '自动演示'}
              </Button>
              <Button variant="secondary" onClick={resetAll}>
                <RotateCcw size={16} />
              </Button>
            </div>
          </div>

          <InfoCard title="最终记忆点">
            <p>{'DNA复制的关键不是背术语，而是看懂流程：打开 -> 配对 -> 延伸 -> 得到两条新双链。'}</p>
          </InfoCard>
        </div>
      </div>
    </div>
  );
}
