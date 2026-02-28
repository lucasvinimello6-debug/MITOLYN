import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

interface UrgencyBadgeProps {
    theme?: 'light' | 'dark';
}

export default function UrgencyBadge({ theme = 'dark' }: UrgencyBadgeProps) {
    const [timeLeft, setTimeLeft] = useState(14 * 60 + 59); // 14:59

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const isDark = theme === 'dark';

    return (
        <div className="flex flex-col items-center justify-center gap-2.5 mt-2 mb-4 w-full">
            {/* Low Stock Indicator */}
            <div className={`flex items-center gap-2 font-semibold text-sm sm:text-base px-4 py-1.5 rounded-full border backdrop-blur-sm transition-all
        ${isDark
                    ? 'bg-red-500/10 border-red-500/30 text-red-400'
                    : 'bg-red-50 border-red-200 text-red-600 shadow-sm'
                }`}
            >
                <span className="relative flex h-2.5 w-2.5">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isDark ? 'bg-red-400' : 'bg-red-500'}`}></span>
                    <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isDark ? 'bg-red-500' : 'bg-red-600'}`}></span>
                </span>
                <span>🔥 High Demand: Limited Stock Available</span>
            </div>

            {/* Countdown Timer */}
            <div className={`flex items-center gap-1.5 text-sm ${isDark ? 'text-white/85' : 'text-ink/70'}`}>
                <Clock className={`w-4 h-4 ${isDark ? 'text-accent' : 'text-primary'}`} />
                <span>Offer expires in: </span>
                <span className={`font-mono font-bold px-2 py-0.5 rounded shadow-sm ${isDark ? 'bg-white/10 text-white' : 'bg-ink/5 text-ink'
                    }`}>
                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </span>
            </div>
        </div>
    );
}
