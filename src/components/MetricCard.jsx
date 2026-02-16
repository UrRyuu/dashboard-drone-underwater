import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export function MetricCard({ title, value, unit, status, icon: Icon, color = "text-neon-cyan" }) {
    const getStatusColor = (s) => {
        switch (s?.toLowerCase()) {
            case 'normal':
            case 'optimal':
            case 'good': return 'text-emerald-400';
            case 'warning': return 'text-amber-400';
            case 'critical': return 'text-rose-500';
            default: return 'text-slate-400';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-theme-card/50 backdrop-blur-md border border-white/5 rounded-2xl p-6 flex flex-col items-start justify-between gap-4 hover:border-white/10 transition-all hover:bg-theme-card/70 group"
        >
            <div className="flex justify-between w-full items-start">
                <div className={cn("p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors", color)}>
                    {Icon && <Icon size={24} />}
                </div>
                {status && (
                    <span className={cn("text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-white/5", getStatusColor(status))}>
                        {status}
                    </span>
                )}
            </div>

            <div className="space-y-1">
                <h3 className="text-xs font-medium tracking-wide text-slate-400 uppercase">{title}</h3>
                <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-white tracking-tight">{value}</span>
                    {unit && <span className="text-sm text-slate-500 font-medium">{unit}</span>}
                </div>
            </div>
        </motion.div>
    );
}
