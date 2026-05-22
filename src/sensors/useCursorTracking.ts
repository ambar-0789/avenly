import { useState, useEffect } from 'react';

export const useCursorTracking = () => {
  const [metrics, setMetrics] = useState({
    velocity: 0,
    isErratic: false,
    lastPos: { x: 0, y: 0 },
    interactionDensity: 0,
    idleTime: 0,
    clickRate: 0,
    lastInteractionAt: Date.now(),
  });

  const [path, setPath] = useState<{ x: number; y: number; t: number }[]>([]);

  useEffect(() => {
    let lastTime = Date.now();
    let moveCount = 0;
    let clickCount = 0;
    let timer: ReturnType<typeof setInterval>;

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      const dt = now - lastTime;
      
      if (dt > 0) {
        setMetrics(prev => {
          const dx = e.clientX - prev.lastPos.x;
          const dy = e.clientY - prev.lastPos.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const vel = dist / dt;

          // Erratic detection: high velocity + frequent direction changes
          const isErratic = vel > 2 && moveCount > 10; 

          return {
            ...prev,
            velocity: vel,
            isErratic,
            lastPos: { x: e.clientX, y: e.clientY },
            idleTime: 0,
            interactionDensity: Math.min(100, prev.interactionDensity + 2),
            lastInteractionAt: now,
          };
        });

        setPath(prev => [...prev.slice(-50), { x: e.clientX, y: e.clientY, t: now }]);
        lastTime = now;
        moveCount++;
      }
    };

    const handleClick = () => {
      clickCount += 1;
      setMetrics(prev => ({
        ...prev,
        lastInteractionAt: Date.now(),
        interactionDensity: Math.min(100, prev.interactionDensity + 4),
      }));
    };

    const handleIdle = () => {
      setMetrics(prev => ({
        ...prev,
        idleTime: prev.idleTime + 1,
        interactionDensity: Math.max(0, prev.interactionDensity - 1),
        clickRate: clickCount,
      }));
      clickCount = 0;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    timer = setInterval(handleIdle, 1000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      clearInterval(timer);
    };
  }, []);

  return { metrics, path };
};
