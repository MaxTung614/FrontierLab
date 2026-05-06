import React from 'react';
import { HelpCircle } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle: string;
  tag: string;
  color: 'cyan' | 'green' | 'purple' | 'yellow' | 'orange' | 'pink' | 'red' | 'blue' | 'indigo' | 'rose' | 'teal';
}

export const Header = React.memo<HeaderProps>(({ title, subtitle, tag, color }) => {
  const colorClasses = {
    cyan: 'text-cyan-400 bg-cyan-900/30 border-cyan-500/30',
    green: 'text-green-400 bg-green-900/30 border-green-500/30',
    purple: 'text-purple-400 bg-purple-900/30 border-purple-500/30',
    yellow: 'text-yellow-400 bg-yellow-900/30 border-yellow-500/30',
    orange: 'text-orange-400 bg-orange-900/30 border-orange-500/30',
    pink: 'text-pink-400 bg-pink-900/30 border-pink-500/30',
    red: 'text-red-400 bg-red-900/30 border-red-500/30',
    blue: 'text-blue-400 bg-blue-900/30 border-blue-500/30',
    indigo: 'text-indigo-400 bg-indigo-900/30 border-indigo-500/30',
    rose: 'text-rose-400 bg-rose-900/30 border-rose-500/30',
    teal: 'text-teal-400 bg-teal-900/30 border-teal-500/30',
  };

  return (
    <div className="mb-8">
      <span className={`inline-block px-3 py-1 rounded text-xs font-bold mb-3 border font-mono tracking-widest ${colorClasses[color]}`}>
        模块: {tag}
      </span>
      <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-3 tracking-tight">{title}</h2>
      <p className="text-slate-400 text-base md:text-lg font-light max-w-2xl">{subtitle}</p>
    </div>
  );
});

interface InfoCardProps {
  title: string;
  children: React.ReactNode;
}

export const InfoCard = React.memo<InfoCardProps>(({ title, children }) => {
  return (
    <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition-colors">
      <h4 className="flex items-center gap-2 font-bold text-slate-200 mb-3 text-xs uppercase tracking-wider">
        <HelpCircle size={16} className="text-cyan-400" />
        {title}
      </h4>
      <div className="text-slate-400 text-sm leading-relaxed space-y-2">
        {children}
      </div>
    </div>
  );
});

export const Button = React.memo<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }>(({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-lg font-bold transition-all active:scale-95 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_20px_rgba(8,145,178,0.3)] hover:shadow-[0_0_30px_rgba(8,145,178,0.5)]",
    secondary: "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
});