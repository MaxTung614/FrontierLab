import React, { useEffect, useMemo, useState } from 'react';
import { Header, InfoCard, Button } from './Shared';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function PhysicsMomentumLab() {
  const [massA, setMassA] = useState(3);
  const [massB, setMassB] = useState(2);
  const [speedA, setSpeedA] = useState(4);
  const [speedB, setSpeedB] = useState(-2);
  const [posA, setPosA] = useState(120);
  const [posB, setPosB] = useState(520);
  const [vA, setVA] = useState(speedA);
  const [vB, setVB] = useState(speedB);
  const [running, setRunning] = useState(false);
  const [collided, setCollided] = useState(false);

  const radiusA = 18 + massA * 2.2;
  const radiusB = 18 + massB * 2.2;

  useEffect(() => {
    if (running || collided) return;
    setVA(speedA);
    setVB(speedB);
  }, [speedA, speedB, running, collided]);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setPosA((x) => x + vA * 1.4);
      setPosB((x) => x + vB * 1.4);
    }, 16);
    return () => clearInterval(timer);
  }, [running, vA, vB]);

  useEffect(() => {
    if (collided) return;
    if (Math.abs(posA - posB) <= radiusA + radiusB) {
      const nextA = ((massA - massB) * vA + 2 * massB * vB) / (massA + massB);
      const nextB = ((massB - massA) * vB + 2 * massA * vA) / (massA + massB);
      setVA(nextA);
      setVB(nextB);
      setCollided(true);
    }
  }, [posA, posB, massA, massB, vA, vB, collided, radiusA, radiusB]);

  useEffect(() => {
    if (posA < -120 || posA > 760 || posB < -120 || posB > 760) {
      setRunning(false);
    }
  }, [posA, posB]);

  const reset = () => {
    setRunning(false);
    setCollided(false);
    setPosA(120);
    setPosB(520);
    setVA(speedA);
    setVB(speedB);
  };

  const momentumTip = useMemo(() => {
    if (!collided) return '先观察碰撞前后两球速度如何变化。';
    if (Math.sign(vA) !== Math.sign(speedA) || Math.sign(vB) !== Math.sign(speedB)) {
      return '发生碰撞后，速度方向改变，这是动量重新分配的直观表现。';
    }
    return '发生碰撞后，两球速度大小发生变化，系统整体趋势保持连续。';
  }, [collided, vA, vB, speedA, speedB]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Header
        title="二维动量守恒"
        subtitle="用两颗小球做碰撞演示，直观看到“碰前碰后，整体运动趋势保持连续”。"
        tag="经典物理"
        color="cyan"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="h-72 bg-slate-950 rounded-xl border border-slate-800 relative overflow-hidden">
              <svg viewBox="0 0 700 280" className="w-full h-full">
                <line x1="20" y1="200" x2="680" y2="200" stroke="#334155" strokeWidth="3" />
                <line x1="20" y1="208" x2="680" y2="208" stroke="#1e293b" strokeWidth="1" />

                <circle cx={posA} cy="160" r={radiusA} fill="#38bdf8" />
                <circle cx={posB} cy="160" r={radiusB} fill="#fb7185" />

                <text x={posA - 10} y="165" fill="#0f172a" fontSize="13" fontWeight="700">A</text>
                <text x={posB - 10} y="165" fill="#0f172a" fontSize="13" fontWeight="700">B</text>

                <text x="40" y="34" fill="#94a3b8" fontSize="12">蓝球速度：{vA.toFixed(1)}</text>
                <text x="40" y="54" fill="#94a3b8" fontSize="12">红球速度：{vB.toFixed(1)}</text>
                {collided && <text x="40" y="78" fill="#22c55e" fontSize="12">已发生碰撞</text>}
              </svg>
            </div>

            <div className="flex gap-3 mt-5">
              <Button onClick={() => setRunning((v) => !v)}>
                {running ? <Pause size={16} /> : <Play size={16} />}
                {running ? '暂停' : '开始碰撞'}
              </Button>
              <Button variant="secondary" onClick={reset}>
                <RotateCcw size={16} />
                重新开始
              </Button>
            </div>
          </div>

          <InfoCard title="看点提示">
            <p>{momentumTip}</p>
            <p>试试“轻球撞重球”和“重球撞轻球”，体会碰撞后的不同结果。</p>
          </InfoCard>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h3 className="text-white font-bold">参数调节</h3>
            <div>
              <div className="flex justify-between text-sm mb-2"><span className="text-slate-300">蓝球大小（质量）</span><span className="text-cyan-400">{massA}</span></div>
              <input type="range" min="1" max="8" value={massA} onChange={(e) => setMassA(Number(e.target.value))} className="w-full accent-cyan-500" disabled={running} />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2"><span className="text-slate-300">红球大小（质量）</span><span className="text-rose-400">{massB}</span></div>
              <input type="range" min="1" max="8" value={massB} onChange={(e) => setMassB(Number(e.target.value))} className="w-full accent-rose-500" disabled={running} />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2"><span className="text-slate-300">蓝球初速度</span><span className="text-cyan-400">{speedA}</span></div>
              <input type="range" min="-8" max="8" value={speedA} onChange={(e) => setSpeedA(Number(e.target.value))} className="w-full accent-cyan-500" disabled={running} />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2"><span className="text-slate-300">红球初速度</span><span className="text-rose-400">{speedB}</span></div>
              <input type="range" min="-8" max="8" value={speedB} onChange={(e) => setSpeedB(Number(e.target.value))} className="w-full accent-rose-500" disabled={running} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
