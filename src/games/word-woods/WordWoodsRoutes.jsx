import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { GameProvider, useGame } from '../../store/GameStore';
import { useEyeTracking } from '../../sensors/useEyeTracking';
import { useFaceTracking } from '../../sensors/useFaceTracking';
import { useEngagementEngine } from '../../adaptive-engine/useEngagementEngine';
import { enqueueAnalyticsEvent } from '../../analytics/client';
import WordWoods from './WordWoods';

const WordWoodsSensorWrapper = ({ children }) => {
  const [sensorsEnabled, setSensorsEnabled] = React.useState(false);
  const { gazeData } = useEyeTracking(sensorsEnabled);
  const { attentionScore, facePresent, videoRef } = useFaceTracking(sensorsEnabled);
  useEngagementEngine(attentionScore, facePresent, gazeData);
  const { state } = useGame();

  React.useEffect(() => {
    if (!sensorsEnabled) return;
    enqueueAnalyticsEvent({
      game: 'word-woods',
      eventType: 'telemetry',
      timestamp: Date.now(),
      focusScore: state.focusScore,
      engagementScore: state.focusScore,
      focusState: state.engagementState,
      interactionPattern: state.engagementState === 'engaged' ? 'steady' : state.engagementState === 'distracted' ? 'scanning' : 'idle',
      gaze: gazeData,
      payload: { level: state.level, score: state.score },
    });
  }, [sensorsEnabled, state.focusScore, state.engagementState, state.level, state.score, gazeData]);

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {!sensorsEnabled && (
        <div style={{ position: 'fixed', right: 16, top: 16, zIndex: 40, background: 'rgba(15, 23, 42, 0.9)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 12, padding: '10px 12px', maxWidth: 300, fontSize: 13, lineHeight: 1.4 }}>
          <p style={{ margin: 0, marginBottom: 8 }}>Enable focus sensors to track gaze, face attention, and engagement for analytics.</p>
          <button onClick={() => setSensorsEnabled(true)} style={{ background: '#22c55e', color: '#052e16', border: 'none', borderRadius: 8, padding: '6px 10px', fontWeight: 700, cursor: 'pointer' }}>Enable sensors</button>
        </div>
      )}

      <video ref={videoRef} className="hidden" />
      {children}
    </div>
  );
};

export function WordWoodsRoutes() {
  return (
    <GameProvider>
      <Routes>
        <Route index element={<WordWoodsSensorWrapper><WordWoods /></WordWoodsSensorWrapper>} />
      </Routes>
    </GameProvider>
  );
}
