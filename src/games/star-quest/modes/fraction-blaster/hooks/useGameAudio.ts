import { useMemo } from "react";

interface GameAudio {
  playShoot: () => void;
  playHit: () => void;
  playWrong: () => void;
  playCombo: () => void;
  startAmbient: () => void;
  stopAmbient: () => void;
}

export const useGameAudio = (): GameAudio =>
  useMemo(
    () => ({
      playShoot: () => undefined,
      playHit: () => undefined,
      playWrong: () => undefined,
      playCombo: () => undefined,
      startAmbient: () => undefined,
      stopAmbient: () => undefined,
    }),
    []
  );
