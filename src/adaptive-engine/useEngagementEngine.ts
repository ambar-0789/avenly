import { useEffect, useState } from 'react';
import { useGame } from '../store/GameStore';
import { useCursorTracking } from '../sensors/useCursorTracking';

interface EngagementWeights {
  face: number;
  cursor: number;
  gaze: number;
}

const DEFAULT_WEIGHTS: EngagementWeights = {
  face: 0.5,
  cursor: 0.3,
  gaze: 0.2,
};

export const useEngagementEngine = (
  faceScore: number,
  facePresent: boolean,
  gazeData: { x: number; y: number } | null
) => {
  const { state, updateFocus, setEngagement } = useGame();
  const { metrics: cursorMetrics } = useCursorTracking();
  const [isVisible, setIsVisible] = useState(
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );

  useEffect(() => {
    const onVisibilityChange = () => setIsVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  useEffect(() => {
    // 1. Calculate Cursor Score
    let cursorScore = 75;
    if (cursorMetrics.isErratic) cursorScore -= 30;
    if (cursorMetrics.idleTime > 4) cursorScore -= cursorMetrics.idleTime * 3;
    if (cursorMetrics.velocity > 0.1) cursorScore += 8;
    if (cursorMetrics.clickRate > 0) cursorScore += 10;
    cursorScore += Math.min(10, cursorMetrics.interactionDensity * 0.1);
    cursorScore = Math.max(0, Math.min(100, cursorScore));

    // 2. Calculate Gaze Score
    let gazeScore = gazeData ? 85 : 45;
    if (gazeData) {
        const offScreen = gazeData.x < 0 || gazeData.x > window.innerWidth || gazeData.y < 0 || gazeData.y > window.innerHeight;
        if (offScreen) gazeScore = 20;
    }

    // 3. Face confidence
    const normalizedFace = facePresent ? Math.max(0, Math.min(100, faceScore)) : 15;

    // 4. Visibility penalty
    const visibilityScore = isVisible ? 100 : 0;

    // 3. Combine with weights
    const combinedScore = (
      normalizedFace * DEFAULT_WEIGHTS.face +
      cursorScore * DEFAULT_WEIGHTS.cursor +
      gazeScore * DEFAULT_WEIGHTS.gaze
    );

    const finalScore = Math.round(combinedScore * 0.85 + visibilityScore * 0.15);
    updateFocus(finalScore);

    // 4. Determine Engagement State
    if (finalScore > 72) {
      setEngagement('engaged');
    } else if (finalScore > 38) {
      setEngagement('distracted');
    } else {
      setEngagement('idle');
    }

  }, [faceScore, facePresent, gazeData, cursorMetrics, isVisible, updateFocus, setEngagement]);

  return state.focusScore;
};
