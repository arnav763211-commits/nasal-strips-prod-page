import { useState, useEffect } from 'react';

export function useViewerCount(min = 7, max = 25, minInterval = 4000, maxInterval = 9000) {
    const [viewerCount, setViewerCount] = useState(() => Math.floor(Math.random() * (max - min + 1)) + min);

    useEffect(() => {
        const fluctuate = () => {
            setViewerCount(prev => {
                const direction = Math.random() > 0.5 ? 1 : -1;
                const step = Math.random() > 0.7 ? 2 : 1;
                const next = prev + (direction * step);
                return Math.min(max, Math.max(min, next));
            });
        };

        const scheduleNext = () => {
            const delay = Math.floor(Math.random() * (maxInterval - minInterval)) + minInterval;
            return setTimeout(() => {
                fluctuate();
                timeoutRef.current = scheduleNext();
            }, delay);
        };

        const timeoutRef = { current: null };
        timeoutRef.current = scheduleNext();

        return () => clearTimeout(timeoutRef.current);
    }, [min, max, minInterval, maxInterval]);

    return viewerCount;
}
