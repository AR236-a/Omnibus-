import React, { useState, useEffect } from 'react';
import { TrendingUp, Flame, Zap, Clock, ShieldAlert, Sparkles } from 'lucide-react';

export const DynamicPricingBanner: React.FC = () => {
  const [tickerIndex, setTickerIndex] = useState(0);

  const updates = [
    {
      icon: <Flame className="w-3.5 h-3.5 text-orange-400 animate-bounce" />,
      text: 'Dynamic Pricing Live: Weekend & Festival surge active on major Inter-state Volvo & Sleeper routes (+12%)',
      badge: 'Surge Update',
      color: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
    },
    {
      icon: <Zap className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />,
      text: 'Early Bird Alert: Flat ₹150 OFF on NueGo Electric AC & BharatBenz coaches booked >48 hrs in advance (Code: FIRSTBUS)',
      badge: 'Flash Deal',
      color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    },
    {
      icon: <TrendingUp className="w-3.5 h-3.5 text-amber-400" />,
      text: 'Fast Filling: 84% seats booked on Delhi-Manali, Bengaluru-Hyderabad & Mumbai-Goa routes for tonight',
      badge: 'Demand Spike',
      color: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    },
    {
      icon: <Clock className="w-3.5 h-3.5 text-sky-400" />,
      text: 'Fare Lock Guarantee: Your selected seat price is locked for 10 minutes at checkout with 0% surge hike',
      badge: 'Price Locked',
      color: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % updates.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [updates.length]);

  const current = updates[tickerIndex];

  return (
    <div className="bg-slate-900 border-b border-slate-800 text-xs py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2 overflow-hidden w-full sm:w-auto">
          <span className={`px-2 py-0.5 rounded-full font-semibold text-[11px] border shrink-0 flex items-center gap-1 ${current.color}`}>
            {current.icon}
            {current.badge}
          </span>
          <p className="text-slate-300 truncate text-xs transition-all duration-300">
            {current.text}
          </p>
        </div>
        <div className="hidden md:flex items-center gap-4 text-slate-400 text-[11px] shrink-0">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            Live GPS Sync Active
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-amber-400 font-medium">All 28 States & 8 UTs Covered</span>
        </div>
      </div>
    </div>
  );
};
