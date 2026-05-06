import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle, XCircle } from 'lucide-react';
import { Header, Button } from './Shared';

interface Question {
  q: string;
  opts: string[];
  a: number;
  expl: string;
}

const QUESTIONS: Question[] = [
  // 光学折射
  { q: '光从空气射入水中时，折射角通常会怎样变化？', opts: ['变大', '变小', '不变', '先变大后变小'], a: 1, expl: '水的折射率更大，光线会向法线偏折，折射角一般变小。' },
  { q: '当入射角超过临界角时会发生什么？', opts: ['光全部折射', '全反射', '光速变为零', '只发生漫反射'], a: 1, expl: '在光由光密介质射向光疏介质且入射角超过临界角时，发生全反射。' },
  // 二维动量守恒
  { q: '二维碰撞中，如果几乎没有外界干扰，哪项规律最稳定？', opts: ['只看左右方向', '只看上下方向', '整体运动趋势守恒', '机械能一定守恒'], a: 2, expl: '可以理解为“整体运动趋势”在碰前碰后保持连续。' },
  { q: '两物体非弹性碰撞后粘在一起，通常不守恒的是？', opts: ['总动量', '动量分量', '总动能', '质心速度'], a: 2, expl: '非弹性碰撞中总动量守恒，但动能通常减少。' },
  // 抛体运动
  { q: '抛出的球在水平方向通常表现为？', opts: ['基本匀速前进', '越来越快', '越来越慢', '先快后慢再加速'], a: 0, expl: '不考虑空气阻力时，水平方向速度变化不大。' },
  { q: '同一初速度下，哪一发射角对应最大射程？', opts: ['30°', '45°', '60°', '75°'], a: 1, expl: '在平地发射并落回同一高度时，45°射程最大。' },
  // 原子核受力模型
  { q: '原子核内使核子聚在一起的主要作用是？', opts: ['万有引力', '电磁力', '强相互作用', '弱相互作用'], a: 2, expl: '短程但很强的强相互作用主导核内束缚。' },
  { q: '质子之间存在电荷斥力，核仍稳定主要因为？', opts: ['中子提供电子', '强作用克服斥力', '核外电子屏蔽', '温度足够低'], a: 1, expl: '在核尺度上强相互作用足够强，可克服质子间库仑斥力。' },
  // 酸碱滴定
  { q: '强酸强碱滴定到当量点时，溶液 pH 约为？', opts: ['3', '5', '7', '11'], a: 2, expl: '理想条件下强酸强碱当量点接近中性，pH 约为 7。' },
  { q: '滴定曲线在当量点附近通常有什么特征？', opts: ['变化极慢', '几乎不变', 'pH陡变', '先降后升'], a: 2, expl: '当量点附近微小体积变化会引起 pH 快速变化。' },
  // 化学反应速率
  { q: '升高温度通常会使反应速率怎样变化？', opts: ['降低', '增大', '不变', '先增后减'], a: 1, expl: '温度升高会提高有效碰撞频率和活化分子比例，速率一般增大。' },
  { q: '催化剂提高反应速率的主要原因是？', opts: ['改变平衡常数', '降低活化能', '增加反应物质量', '提高生成物浓度'], a: 1, expl: '催化剂提供新路径，降低活化能，但不改变平衡常数。' },
  // 细胞结构漫游
  { q: '被称为细胞“能量工厂”的细胞器是？', opts: ['核糖体', '线粒体', '高尔基体', '液泡'], a: 1, expl: '线粒体通过细胞呼吸产生 ATP。' },
  { q: '细胞膜最重要的功能之一是？', opts: ['储存DNA', '选择透过', '合成核糖体', '分解蛋白质'], a: 1, expl: '细胞膜具有选择透过性，调控物质进出。' },
  // 神经传导
  { q: '神经元内信号的常见传导方向是？', opts: ['轴突→树突', '树突→胞体→轴突', '胞体→树突', '任意双向'], a: 1, expl: '通常由树突接收，经胞体整合，再沿轴突输出。' },
  { q: '刺激增强时，神经系统常用什么编码强度？', opts: ['单个脉冲幅度变大', '脉冲频率提高', '轴突变粗', '突触消失'], a: 1, expl: '动作电位幅度近似恒定，强度更多通过发放频率编码。' },
  // DNA复制
  { q: 'DNA复制遵循哪种基本方式？', opts: ['全保留复制', '半保留复制', '随机复制', '逆向复制'], a: 1, expl: '每条子代 DNA 含一条母链和一条新链，即半保留复制。' },
  { q: 'DNA复制时，新链延伸的方向特点是？', opts: ['有固定方向', '完全随机', '先快后慢', '方向会来回变'], a: 0, expl: '复制酶工作时有固定方向，不是随意拼接。' }
];

export default function QuantumQuiz() {
  const [step, setStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<Array<number | null>>(() => Array(QUESTIONS.length).fill(null));

  const total = QUESTIONS.length;
  const currentQ = QUESTIONS[step];
  const selectedOption = answers[step];
  const isAnswered = selectedOption !== null;
  const correctCount = useMemo(
    () => answers.reduce((acc, ans, idx) => (ans === QUESTIONS[idx].a ? acc + 1 : acc), 0),
    [answers]
  );
  const score = useMemo(() => Math.round((correctCount / total) * 100), [correctCount, total]);
  const resultText = useMemo(() => {
    if (score >= 90) return '表现优秀，三大板块掌握非常扎实。';
    if (score >= 70) return '整体不错，建议回顾错题对应模块。';
    return '建议先回到各模块再练习一轮。';
  }, [score]);

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = idx;
      return next;
    });
  };

  const nextQuestion = () => {
    if (step < total - 1) {
      setStep((s) => s + 1);
      return;
    }
    setShowResult(true);
  };

  if (showResult) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] animate-in zoom-in duration-500">
        <div className="w-32 h-32 bg-gradient-to-tr from-cyan-500 to-emerald-500 rounded-full flex items-center justify-center mb-8 shadow-[0_0_60px_rgba(16,185,129,0.3)] p-1">
          <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
            <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">{score}分</span>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">测试完成</h2>
        <p className="text-slate-400 mb-8 text-center max-w-md">{resultText}</p>
        <Button
          onClick={() => {
            setStep(0);
            setShowResult(false);
            setAnswers(Array(QUESTIONS.length).fill(null));
          }}
        >
          重新测试
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Header
        title="综合测试模块"
        subtitle="共18题，每个小内容2题。完成后以“分”展示结果。"
        tag="测试模块"
        color="indigo"
      />

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-slate-800">
          <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${((step + 1) / total) * 100}%` }} />
        </div>

        <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-widest mb-8">
          <span>问题 {step + 1} / {total}</span>
          <span>当前得分: {score}分</span>
        </div>

        <h3 className="text-2xl md:text-3xl font-bold text-white mb-10 leading-snug">{currentQ.q}</h3>

        <div className="space-y-4">
          {currentQ.opts.map((opt, i) => {
            let stateClass = 'border-slate-700 hover:bg-slate-800 hover:border-slate-500 text-slate-300';
            if (isAnswered) {
              if (i === currentQ.a) stateClass = 'border-green-500 bg-green-500/10 text-green-400';
              else if (i === selectedOption) stateClass = 'border-red-500 bg-red-500/10 text-red-400';
              else stateClass = 'border-slate-800 text-slate-600 opacity-50';
            }
            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                disabled={isAnswered}
                className={`w-full text-left p-5 rounded-xl border-2 transition-all flex justify-between items-center group ${stateClass}`}
              >
                <span className="text-lg">{opt}</span>
                {isAnswered && i === currentQ.a && <CheckCircle className="text-green-500" />}
                {isAnswered && i === selectedOption && i !== currentQ.a && <XCircle className="text-red-500" />}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="mt-8 animate-in fade-in slide-in-from-bottom-2">
            <div className="p-4 bg-slate-800/50 rounded-lg border-l-4 border-indigo-500 mb-6">
              <p className="text-slate-300 text-sm">{currentQ.expl}</p>
            </div>
            <Button onClick={nextQuestion} className="w-full">
              {step === total - 1 ? '完成测试' : '下一题'} <ArrowRight size={18} />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
