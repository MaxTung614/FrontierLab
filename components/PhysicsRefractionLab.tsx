import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { Header, InfoCard } from './Shared';
import { Sun } from 'lucide-react';
import { throttle } from 'lodash';

const MATERIALS = [
  { name: '空气', n: 1.0 },
  { name: '水', n: 1.33 },
  { name: '玻璃', n: 1.5 },
  { name: '钻石', n: 2.42 },
];

export default function PhysicsRefractionLab() {
  // UI State - only used for rendering controls
  const [n1, setN1] = useState(1.0);
  const [n2, setN2] = useState(1.5);
  const [displayAngle1, setDisplayAngle1] = useState(45);
  
  // Simulation State Refs - accessed by the rendering loop without triggering re-renders
  const stateRef = useRef({
    n1: 1.0,
    n2: 1.5,
    angle1: 45,
    time: 0
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(null);

  // Throttled update for performance
  const throttledUpdate = useMemo(() => 
    throttle((newAngle: number) => {
      stateRef.current.angle1 = newAngle;
      setDisplayAngle1(newAngle);
    }, 16), // Approx 60Hz
  []);

  // Update simulation parameters based on UI
  useEffect(() => {
    stateRef.current.n1 = n1;
    stateRef.current.n2 = n2;
  }, [n1, n2]);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { n1, n2, angle1 } = stateRef.current;
    stateRef.current.time += 0.016; // Increment virtual time

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    // Snell's Law calculation
    const rad1 = (angle1 * Math.PI) / 180;
    const sin2 = (n1 / n2) * Math.sin(rad1);
    const isTotalInternalReflection = sin2 > 1;
    const rad2 = isTotalInternalReflection ? null : Math.asin(sin2);
    const angle2 = rad2 !== null ? (rad2 * 180) / Math.PI : null;

    // --- DRAWING LOOP ---
    ctx.clearRect(0, 0, width, height);

    // Medium Backgrounds
    ctx.fillStyle = 'rgba(15, 23, 42, 0.5)';
    ctx.fillRect(0, 0, width, centerY);
    ctx.fillStyle = 'rgba(30, 58, 138, 0.2)';
    ctx.fillRect(0, centerY, width, centerY);

    // Interface & Normal
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.strokeStyle = '#475569';
    ctx.stroke();
    ctx.setLineDash([]);

    // Incident Ray with slight "pulse" or flow animation
    const rayLength = 150;
    const startX = centerX - Math.sin(rad1) * rayLength;
    const startY = centerY - Math.cos(rad1) * rayLength;

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(centerX, centerY);
    ctx.strokeStyle = '#fbbf24';
    ctx.shadowBlur = 10;
    ctx.shadowColor = 'rgba(251, 191, 36, 0.5)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Particles/Flow Effect
    const particleProgress = (stateRef.current.time % 1);
    const px = startX + (centerX - startX) * particleProgress;
    const py = startY + (centerY - startY) * particleProgress;
    ctx.beginPath();
    ctx.arc(px, py, 2, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();

    // Refracted or Reflected Ray
    if (isTotalInternalReflection) {
      const endX = centerX + Math.sin(rad1) * rayLength;
      const endY = centerY - Math.cos(rad1) * rayLength;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = '#f87171';
      ctx.lineWidth = 3;
      ctx.stroke();
      
      ctx.fillStyle = '#f87171';
      ctx.font = 'bold 12px Inter';
      ctx.fillText('全反射!', centerX + 50, centerY - 30);
    } else if (rad2 !== null) {
      const endX = centerX + Math.sin(rad2) * rayLength;
      const endY = centerY + Math.cos(rad2) * rayLength;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Particle flow in second medium
      const p2x = centerX + (endX - centerX) * particleProgress;
      const p2y = centerY + (endY - centerY) * particleProgress;
      ctx.beginPath();
      ctx.arc(p2x, p2y, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
    }

    // Text Overlay
    ctx.font = '12px JetBrains Mono';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`第一层材料`, 20, 30);
    ctx.fillText(`第二层材料`, 20, height - 20);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`入射角: ${angle1}°`, centerX - 70, centerY - 40);
    if (!isTotalInternalReflection && angle2 !== null) {
      ctx.fillText(`折射角: ${angle2.toFixed(1)}°`, centerX + 20, centerY + 40);
    }

    requestRef.current = requestAnimationFrame(render);
  }, []);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(render);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [render]);

  const currentAngle2 = useMemo(() => {
    const rad1 = (displayAngle1 * Math.PI) / 180;
    const sin2 = (n1 / n2) * Math.sin(rad1);
    if (sin2 > 1) return null;
    return (Math.asin(sin2) * 180) / Math.PI;
  }, [displayAngle1, n1, n2]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Header 
        title="光学折射" 
        subtitle="观察光线从一种材料进入另一种材料时，方向如何变化。"
        tag="经典物理"
        color="yellow"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-8 flex items-center justify-center relative shadow-2xl">
            <canvas ref={canvasRef} width={600} height={400} className="max-w-full h-auto rounded-lg bg-slate-950/50 shadow-inner" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
             <InfoCard title="独立渲染循环">
               <div className="flex items-center gap-2 text-cyan-400 font-mono mb-2">
                 <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
                 AnimationFrame 活跃中
               </div>
               动画逻辑完全脱离 React 的 DOM 周期，通过 <code>requestAnimationFrame</code> 确保 60FPS 的丝滑体验。
             </InfoCard>
             <InfoCard title="全反射现象">
               当光从更“难通过”的材料射向更“容易通过”的材料时，角度过大就可能被完全弹回去，这就是全反射。
             </InfoCard>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-white font-bold mb-6 flex items-center gap-2 font-mono">
              <Sun size={20} className="text-yellow-400" />
              SIM_CONTROL
            </h3>

            <div className="space-y-8">
              <div>
                <div className="flex justify-between mb-4">
                  <label className="text-slate-300 font-medium">入射角</label>
                  <span className="text-yellow-400 font-mono font-bold text-lg">{displayAngle1}°</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="89" 
                  defaultValue={displayAngle1} 
                  onChange={(e) => throttledUpdate(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                />
              </div>

              <div>
                <label className="text-slate-300 font-medium block mb-3">第一层材料</label>
                <div className="grid grid-cols-2 gap-2">
                  {MATERIALS.map(m => (
                    <button
                      key={`m1-${m.name}`}
                      onClick={() => setN1(m.n)}
                      className={`px-3 py-2 rounded-lg text-xs font-bold transition-all border ${
                        n1 === m.n ? 'bg-yellow-400/20 border-yellow-400 text-yellow-400' : 'bg-slate-800 border-slate-700 text-slate-400'
                      }`}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-slate-300 font-medium block mb-3">第二层材料</label>
                <div className="grid grid-cols-2 gap-2">
                  {MATERIALS.map(m => (
                    <button
                      key={`m2-${m.name}`}
                      onClick={() => setN2(m.n)}
                      className={`px-3 py-2 rounded-lg text-xs font-bold transition-all border ${
                        n2 === m.n ? 'bg-cyan-400/20 border-cyan-400 text-cyan-400' : 'bg-slate-800 border-slate-700 text-slate-400'
                      }`}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 font-mono">
                 <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">折射角</span>
                    <span className="text-white">{currentAngle2 === null ? '全反射' : `${currentAngle2.toFixed(2)}°`}</span>
                 </div>
                 <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">全反射阈值</span>
                    <span className="text-rose-400">{n1 > n2 ? `${(Math.asin(n2/n1) * 180 / Math.PI).toFixed(2)}°` : '无'}</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
