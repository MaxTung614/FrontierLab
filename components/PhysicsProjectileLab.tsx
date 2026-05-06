import React, { useEffect, useMemo, useState } from 'react';
import { Header, InfoCard, Button } from './Shared';
import { Pause, Play, RotateCcw } from 'lucide-react';

export default function PhysicsProjectileLab() {
  const [speed, setSpeed] = useState(20);
  const [angle, setAngle] = useState(45);
  const [timeRatio, setTimeRatio] = useState(0);
  const [playing, setPlaying] = useState(false);
  const g = 9.8;

  const result = useMemo(() => {
    const rad = (angle * Math.PI) / 180;
    const vx = speed * Math.cos(rad);
    const vy = speed * Math.sin(rad);
    const flightTime = (2 * vy) / g;
    const maxHeight = (vy * vy) / (2 * g);
    const range = vx * flightTime;
    return { vx, vy, flightTime, maxHeight, range };
  }, [speed, angle]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setTimeRatio((v) => {
        const next = v + 0.01;
        if (next >= 1) {
          setPlaying(false);
          return 1;
        }
        return next;
      });
    }, 20);
    return () => clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    setTimeRatio(0);
    setPlaying(false);
  }, [speed, angle]);

  const current = useMemo(() => {
    const t = result.flightTime * timeRatio;
    const x = result.vx * t;
    const y = result.vy * t - 0.5 * g * t * t;
    return { t, x, y: Math.max(0, y) };
  }, [result, timeRatio]);

  const sampledPath = useMemo(() => {
    const points: Array<{ x: number; y: number }> = [];
    for (let i = 0; i <= 40; i += 1) {
      const t = (result.flightTime * i) / 40;
      const x = result.vx * t;
      const y = Math.max(0, result.vy * t - 0.5 * g * t * t);
      points.push({ x, y });
    }
    return points;
  }, [result]);

  const viewMaxX = Math.max(20, result.range) * 1.02;
  const viewMaxY = Math.max(5, result.maxHeight) * 1.6;
  const toSvgX = (x: number) => 40 + (x / viewMaxX) * 620;
  const toSvgY = (y: number) => 260 - (y / viewMaxY) * 220;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Header
        title="抛体运动"
        subtitle="像扔球一样调节角度和力度，观察球在空中的弧线轨迹与落点变化。"
        tag="经典物理"
        color="orange"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <div className="h-72 bg-slate-950 rounded-xl border border-slate-800 relative overflow-hidden">
              <svg viewBox="0 0 700 300" className="w-full h-full">
                {Array.from({ length: 8 }).map((_, i) => (
                  <line key={`vx-${i}`} x1={40 + i * 80} y1="20" x2={40 + i * 80} y2="260" stroke="#1e293b" strokeWidth="1" />
                ))}
                {Array.from({ length: 5 }).map((_, i) => (
                  <line key={`hy-${i}`} x1="40" y1={40 + i * 50} x2="680" y2={40 + i * 50} stroke="#1e293b" strokeWidth="1" />
                ))}
                <line x1="20" y1="260" x2="680" y2="260" stroke="#334155" strokeWidth="2" />

                <polyline
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="3"
                  points={sampledPath.map((p) => `${toSvgX(p.x)},${toSvgY(p.y)}`).join(' ')}
                />

                <circle cx="40" cy="260" r="5" fill="#fbbf24" />
                <circle cx={toSvgX(result.range)} cy="260" r="5" fill="#fb7185" />

                <circle cx={toSvgX(current.x)} cy={toSvgY(current.y)} r="7" fill="#38bdf8">
                  <animate attributeName="r" values="6;8;6" dur="0.8s" repeatCount="indefinite" />
                </circle>

                <text x="46" y="22" fill="#94a3b8" fontSize="11">发射点</text>
                <text x={toSvgX(result.range) - 18} y="280" fill="#94a3b8" fontSize="11">落点</text>
                {Array.from({ length: 6 }).map((_, i) => {
                  const x = 40 + i * 124;
                  const d = (viewMaxX * i) / 5;
                  return <text key={`tick-${i}`} x={x - 8} y="274" fill="#64748b" fontSize="9">{Math.round(d)}m</text>;
                })}
                <text x="620" y="276" fill="#64748b" fontSize="10">地面距离自适应</text>
              </svg>
            </div>
            <div className="flex gap-3 mt-5">
              <Button onClick={() => setPlaying((v) => !v)}>
                {playing ? <Pause size={16} /> : <Play size={16} />}
                {playing ? '暂停' : '播放轨迹'}
              </Button>
              <Button variant="secondary" onClick={() => { setTimeRatio(0); setPlaying(false); }}>
                <RotateCcw size={16} />
                复位
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-sm">
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">飞行时间</p>
              <p className="text-cyan-400 text-xl font-bold">{result.flightTime.toFixed(2)} s</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">最高高度</p>
              <p className="text-orange-400 text-xl font-bold">{result.maxHeight.toFixed(2)} m</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">水平射程</p>
              <p className="text-emerald-400 text-xl font-bold">{result.range.toFixed(2)} m</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">当前时刻</p>
              <p className="text-blue-400 text-xl font-bold">{current.t.toFixed(2)} s</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">当前位置</p>
              <p className="text-violet-400 text-sm font-bold">水平 {current.x.toFixed(2)} m / 高度 {current.y.toFixed(2)} m</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <label className="text-slate-300">初速度</label>
                <span className="text-cyan-400 font-mono">{speed} m/s</span>
              </div>
              <input
                type="range"
                min="5"
                max="80"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <label className="text-slate-300">发射角</label>
                <span className="text-orange-400 font-mono">{angle}°</span>
              </div>
              <input
                type="range"
                min="10"
                max="80"
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="w-full accent-orange-500"
              />
            </div>
          </div>

          <InfoCard title="怎么理解这个现象">
            <p>球在水平方向会持续向前，在竖直方向会逐渐下落，所以形成弧线。</p>
            <p>角度太小时飞不高，角度太大时飞不远，中间会有一个更平衡的角度。</p>
            <p>你可以多试几组参数，感受“力度”和“角度”如何一起决定落点。</p>
          </InfoCard>
        </div>
      </div>
    </div>
  );
}
