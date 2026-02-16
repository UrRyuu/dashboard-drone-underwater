import React from 'react';
import { cn } from '../lib/utils';

export function Layout({ children, className }) {
    return (
        <div className={cn("min-h-screen bg-theme-bg text-slate-300 p-4 md:p-8 font-mono relative overflow-hidden", className)}>
            {/* Background Gradients */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />

            <main className="relative z-10 max-w-7xl mx-auto space-y-6">
                {children}
            </main>
        </div>
    );
}
