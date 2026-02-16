import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export function LogPanel({ logs }) {
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    const getLevelColor = (level) => {
        switch (level) {
            case 'INFO': return 'text-sky-400';
            case 'SUCCESS': return 'text-emerald-400';
            case 'WARN': return 'text-amber-400';
            case 'ERROR': return 'text-rose-500';
            case 'SYS': return 'text-violet-400';
            default: return 'text-slate-400';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="col-span-1 bg-theme-card/50 backdrop-blur-md border border-white/5 rounded-2xl p-6 h-[400px] flex flex-col shadow-xl"
        >
            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-4">
                <div className="w-2 h-2 rounded-full bg-slate-500" />
                <h2 className="text-slate-200 font-bold tracking-wide text-xs uppercase">System Logs</h2>
            </div>

            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto space-y-3 font-mono text-xs pr-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent"
            >
                {logs.length === 0 ? (
                    <div className="text-slate-600 italic">Waiting for system logs...</div>
                ) : (
                    logs.map((log, i) => (
                        <div key={i} className="flex gap-3 hover:bg-white/5 p-2 rounded transition-colors group">
                            <span className="text-slate-600 w-16 shrink-0">{new Date().toLocaleTimeString([], { hour12: false })}</span>
                            <div className="flex-1">
                                <span className={cn("font-bold mr-2", getLevelColor(log.level))}>{log.level}</span>
                                <span className="text-slate-300">{log.msg}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </motion.div>
    );
}
