import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { GameProvider, useGame } from '../../store/GameStore';
import { StarQuestHome } from './StarQuestHome';
import { FractionBlaster } from './modes/FractionBlaster';
import { FractionBuilder } from './modes/FractionBuilder';
import { HUD } from '../../components/star-quest/HUD';
import { PrivacyConsentModal } from '../../components/star-quest/PrivacyConsentModal';
import { useEyeTracking } from '../../sensors/useEyeTracking';
import { useFaceTracking } from '../../sensors/useFaceTracking';
import { useEngagementEngine } from '../../adaptive-engine/useEngagementEngine';
import { enqueueAnalyticsEvent } from '../../analytics/client';

const StarQuestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [consentGiven, setConsentGiven] = React.useState(false);
  const { gazeData } = useEyeTracking(consentGiven);
  const { attentionScore, facePresent, videoRef } = useFaceTracking(consentGiven);
  useEngagementEngine(attentionScore, facePresent, gazeData);
  const { state } = useGame();

  React.useEffect(() => {
    if (!consentGiven) return;
    enqueueAnalyticsEvent({
      game: 'star-quest',
      eventType: 'telemetry',
      timestamp: Date.now(),
      focusScore: state.focusScore,
      engagementScore: state.focusScore,
      focusState: state.engagementState,
      interactionPattern: state.engagementState === 'engaged' ? 'steady' : state.engagementState === 'distracted' ? 'scanning' : 'idle',
      gaze: gazeData,
      payload: { level: state.level, score: state.score },
    });
  }, [consentGiven, state.focusScore, state.engagementState, state.level, state.score, gazeData]);

  return (
    <div className="relative min-h-screen bg-game-background selection:bg-game-primary selection:text-black">
      {!consentGiven && <PrivacyConsentModal onAccept={() => setConsentGiven(true)} />}
      <video ref={videoRef} className="hidden" />
      {consentGiven && <HUD />}
      <main className={`relative z-0 transition-opacity duration-200 ${consentGiven ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        {children}
      </main>
    </div>
  );
};

export const StarQuestRoutes: React.FC = () => {
  return (
    <GameProvider>
      <Routes>
        <Route index element={<StarQuestHome />} />
        <Route path="play/blaster" element={<StarQuestWrapper><div className="max-w-6xl mx-auto px-8 pt-32 pb-12"><FractionBlaster /></div></StarQuestWrapper>} />
        <Route path="play/builder" element={<StarQuestWrapper><div className="max-w-6xl mx-auto px-8 pt-32 pb-12"><FractionBuilder /></div></StarQuestWrapper>} />
      </Routes>
    </GameProvider>
  );
};
