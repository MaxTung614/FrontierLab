import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Header, InfoCard, Button } from './Shared';
import { Pause, Play, RotateCcw } from 'lucide-react';

type Kind = 'A' | 'B' | 'P';
type Particle = { x: number; y: number; vx: number; vy: number; kind: Kind };

const BOX = { w: 560, h: 240 };
const RADIUS = 5;

function createParticles(level: number, temp: number): Particle[] {
  const each = Math.max(8, Math.round(8 + level * 0.24));
  const speedBase = 0.8 + temp / 80;
  const arr: Particle[] = [];

  for (let i = 0; i < each; i += 1) {
    arr.push({
      x: 20 + Math.random() * (BOX.w - 40),
      y: 20 + Math.random() * (BOX.h - 40),
      vx: (Math.random() - 0.5) * speedBase * 2,
      vy: (Math.random() - 0.5) * speedBase * 2,
      kind: 'A'
    });
    arr.push({
      x: 20 + Math.random() * (BOX.w - 40),
      y: 20 + Math.random() * (BOX.h - 40),
      vx: (Math.random() - 0.5) * speedBase * 2,
      vy: (Math.random() - 0.5) * speedBase * 2,
      kind: 'B'
    });
  }
  return arr;
}

export default function MoleculeLab() {
  const [temperature, setTemperature] = useState(45);
  const [concentration, setConcentration] = useState(50);
  const [catalyst, setCatalyst] = useState(false);
  const [running, setRunning] = useState(true);
  const [particles, setParticles] = useState<Particle[]>(() => createParticles(50, 45));
  const [reactionCount, setReactionCount] = useState(0);

  const reactionCountRef = useRef(0);

  const reset = () => {
    const next = createParticles(concentration, temperature);
    setParticles(next);
    setReactionCount(0);
    reactionCountRef.current = 0;
  };

  useEffect(() => {
    reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [concentration]);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setParticles((prev) => {
        const list = prev.map((p) => {
          const speedFactor = 0.6 + temperature / 90;
          let x = p.x + p.vx * speedFactor;
          let y = p.y + p.vy * speedFactor;
          let vx = p.vx;
          let vy = p.vy;

          if (x < RADIUS || x > BOX.w - RADIUS) vx = -vx;
          if (y < RADIUS || y > BOX.h - RADIUS) vy = -vy;
          x = Math.max(RADIUS, Math.min(BOX.w - RADIUS, x));
          y = Math.max(RADIUS, Math.min(BOX.h - RADIUS, y));

          return { ...p, x, y, vx, vy };
        });

        const alive = [...list];
        let localReaction = 0;
        const chance = 0.01 + temperature / 2200 + (catalyst ? 0.03 : 0);

        for (let i = 0; i < alive.length; i += 1) {
          if (alive[i].kind !== 'A' && alive[i].kind !== 'B') continue;
          for (let j = i + 1; j < alive.length; j += 1) {
            if (
              (alive[i].kind === 'A' && alive[j].kind === 'B') ||
              (alive[i].kind === 'B' && alive[j].kind === 'A')
            ) {
              const dx = alive[i].x - alive[j].x;
              const dy = alive[i].y - alive[j].y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < 11 && Math.random() < chance) {
                const nx = (alive[i].x + alive[j].x) / 2;
                const ny = (alive[i].y + alive[j].y) / 2;
                const nvx = (alive[i].vx + alive[j].vx) / 2;
                const nvy = (alive[i].vy + alive[j].vy) / 2;

                alive[i] = { x: nx, y: ny, vx: nvx, vy: nvy, kind: 'P' };
                alive.splice(j, 1);
                localReaction += 1;
                break;
              }
            }
          }
        }

        if (localReaction > 0) {
          reactionCountRef.current += localReaction;
          setReactionCount(reactionCountRef.current);
        }
        return alive;
      });
    }, 40);

    return () => clearInterval(timer);
  }, [running, temperature, catalyst]);

  const stats = useMemo(() => {
    const a = particles.filter((p) => p.kind === 'A').length;
    const b = particles.filter((p) => p.kind === 'B').length;
    const p = particles.filter((pt) => pt.kind === 'P').length;
    const level = Math.min(100, Math.round((reactionCount / Math.max(1, a + b + p)) * 220));
    return { a, b, p, level };
  }, [particles, reactionCount]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Header
        title="化学反应速率"
        subtitle="看红蓝粒子在容器中碰撞并生成绿色产物，直观理解“反应快慢”。"
        tag="基础化学"
        color="teal"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
              <svg viewBox={`0 0 ${BOX.w + 40} ${BOX.h + 60}`} className="w-full h-[290px]">
                <rect x="20" y="20" width={BOX.w} height={BOX.h} rx="12" fill="none" stroke="#334155" strokeWidth="2" />
                {catalyst && <rect x="250" y="30" width="80" height="220" fill="rgba(16,185,129,0.12)" stroke="#10b981" />}

                {particles.map((pt, i) => (
                  <circle
                    key={i}
                    cx={20 + pt.x}
                    cy={20 + pt.y}
                    r={pt.kind === 'P' ? 5.5 : 5}
                    fill={pt.kind === 'A' ? '#22d3ee' : pt.kind === 'B' ? '#fb7185' : '#22c55e'}
                  />
                ))}

                <text x="26" y="274" fill="#94a3b8" fontSize="12">{'蓝色(A) + 红色(B) 发生有效碰撞后 -> 绿色(产物)'}</text>
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">蓝色粒子</p>
              <p className="text-cyan-400 text-2xl font-bold">{stats.a}</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">红色粒子</p>
              <p className="text-rose-400 text-2xl font-bold">{stats.b}</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">绿色产物</p>
              <p className="text-emerald-400 text-2xl font-bold">{stats.p}</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">反应活跃度</p>
              <p className="text-white text-2xl font-bold">{stats.level}</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <div className="flex gap-2">
              <Button onClick={() => setRunning((v) => !v)} className="flex-1">
                {running ? <Pause size={16} /> : <Play size={16} />}
                {running ? '暂停' : '继续'}
              </Button>
              <Button variant="secondary" onClick={reset}>
                <RotateCcw size={16} />
              </Button>
            </div>

            <div>
              <div className="flex justify-between mb-2 text-sm">
                <label className="text-slate-300">温度（越高越快）</label>
                <span className="text-orange-400 font-mono">{temperature}</span>
              </div>
              <input type="range" min="10" max="100" value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} className="w-full accent-orange-500" />
            </div>

            <div>
              <div className="flex justify-between mb-2 text-sm">
                <label className="text-slate-300">浓度（越高越密）</label>
                <span className="text-cyan-400 font-mono">{concentration}</span>
              </div>
              <input type="range" min="10" max="100" value={concentration} onChange={(e) => setConcentration(Number(e.target.value))} className="w-full accent-cyan-500" />
            </div>

            <label className="flex items-center gap-3 text-slate-200">
              <input type="checkbox" checked={catalyst} onChange={(e) => setCatalyst(e.target.checked)} className="accent-emerald-500" />
              使用催化帮助（更容易反应）
            </label>
          </div>

          <InfoCard title="怎么观察更直观">
            <p>把温度和浓度从低拉到高，你会看到粒子运动更快、更密，绿色产物增长更快。</p>
            <p>开启催化帮助后，碰撞更容易变成“有效反应”，产物出现速度会明显提高。</p>
          </InfoCard>
        </div>
      </div>
    </div>
  );
}
