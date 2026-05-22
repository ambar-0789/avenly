import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Pause, Play, RotateCcw, Sparkles, Target, Zap } from "lucide-react";
import { useGame } from "../../../store/GameStore";
import { useRafLoop } from "./fraction-blaster/hooks/useRafLoop";
import { useGameAudio } from "./fraction-blaster/hooks/useGameAudio";
import type { Asteroid, BurstEffect, Fraction } from "./fraction-blaster/types";
import {
  areEquivalentFractions,
  createDistractorFraction,
  createEquivalentFraction,
  createTargetFraction,
  formatFraction,
} from "./fraction-blaster/utils/fractions";

type GamePhase = "start" | "countdown" | "playing" | "paused" | "results";

const ROUND_MS = 70000;
const BASE_SPAWN_MS = 820;
const MIN_SPAWN_MS = 260;
const FIELD = { width: 100, height: 100 };
const MAX_ASTEROIDS = 8;
const PLAY_MARGIN = 8;

export const FractionBlaster: React.FC = () => {
  const { addScore, resetStreak, setPaused, state } = useGame();
  const audio = useGameAudio();

  const [phase, setPhase] = useState<GamePhase>("start");
  const [countdown, setCountdown] = useState(3);
  const [target, setTarget] = useState<Fraction>(() => createTargetFraction(1));
  const [asteroids, setAsteroids] = useState<Asteroid[]>([]);
  const [effects, setEffects] = useState<BurstEffect[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [misses, setMisses] = useState(0);
  const [timeLeftMs, setTimeLeftMs] = useState(ROUND_MS);
  const [screenShake, setScreenShake] = useState(0);
  const [hitStop, setHitStop] = useState(0);
  const [tabAwayCount, setTabAwayCount] = useState(0);
  const [hintPulse, setHintPulse] = useState(false);

  const idRef = useRef(1);
  const spawnMsRef = useRef(0);
  const playingRef = useRef(false);

  const level = useMemo(() => Math.max(1, Math.floor(score / 1000) + 1), [score]);
  const focusBand = state.focusScore > 72 ? "engaged" : state.focusScore > 38 ? "distracted" : "idle";
  const focusBoost = focusBand === "engaged" ? 1.12 : focusBand === "distracted" ? 0.92 : 0.78;
  const comboMultiplier = Math.min(5, 1 + Math.floor(combo / 4) * 0.3);
  const spawnInterval = Math.max(MIN_SPAWN_MS, Math.round((BASE_SPAWN_MS - (level - 1) * 85) / focusBoost));

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState !== "visible" && playingRef.current) {
        setTabAwayCount((prev) => prev + 1);
        setPhase("paused");
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => {
    if (focusBand !== "distracted") return;
    const t = setInterval(() => setHintPulse((prev) => !prev), 900);
    return () => clearInterval(t);
  }, [focusBand]);

  const resetGame = useCallback(() => {
    setPhase("start");
    setCountdown(3);
    setTarget(createTargetFraction(1));
    setAsteroids([]);
    setEffects([]);
    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setMisses(0);
    setTimeLeftMs(ROUND_MS);
    setScreenShake(0);
    setHitStop(0);
    resetStreak();
    setPaused(false);
  }, [resetStreak, setPaused]);

  const addEffect = useCallback((effect: Omit<BurstEffect, "id">) => {
    const id = idRef.current++;
    setEffects((prev) => [...prev, { id, ...effect }]);
    setTimeout(() => setEffects((prev) => prev.filter((e) => e.id !== id)), 650);
  }, []);

  const findOpenPosition = useCallback((existing: Asteroid[], size: number) => {
    const minGap = Math.max(13, size / 6.2);

    for (let attempt = 0; attempt < 28; attempt += 1) {
      const candidate = {
        x: PLAY_MARGIN + Math.random() * (FIELD.width - PLAY_MARGIN * 2),
        y: 18 + Math.random() * 68,
      };

      const hasCollision = existing.some((asteroid) => {
        const dx = asteroid.x - candidate.x;
        const dy = asteroid.y - candidate.y;
        return Math.sqrt(dx * dx + dy * dy) < minGap;
      });

      if (!hasCollision) return candidate;
    }

    return {
      x: PLAY_MARGIN + Math.random() * (FIELD.width - PLAY_MARGIN * 2),
      y: 18 + Math.random() * 68,
    };
  }, []);

  const spawnAsteroid = useCallback(() => {
    const equivalentChanceBase = focusBand === "idle" ? 0.62 : focusBand === "distracted" ? 0.54 : 0.42;
    const isEquivalent = Math.random() < Math.min(0.75, equivalentChanceBase + level * 0.012);
    const fraction = isEquivalent ? createEquivalentFraction(target, level) : createDistractorFraction(target, level);

    const radiusBias = focusBand === "idle" ? 1.25 : focusBand === "distracted" ? 1.1 : 1;
    const size = Math.max(58, (82 - Math.min(24, level * 3.2)) * radiusBias);
    const speed = (18 + level * 2.8) * focusBoost;

    setAsteroids((prev) => {
      if (prev.length >= MAX_ASTEROIDS) return prev;

      const position = findOpenPosition(prev, size);
      const angle = Math.random() * Math.PI * 2;

      return [
        ...prev,
        {
        id: idRef.current++,
        fraction,
        x: position.x,
        y: position.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 55,
        isTargetEquivalent: areEquivalentFractions(fraction, target),
      },
      ];
    });
  }, [findOpenPosition, focusBand, focusBoost, level, target]);

  const startMission = useCallback(() => {
    setPhase("countdown");
    setCountdown(3);
    setTimeLeftMs(ROUND_MS);
    setAsteroids([]);
    setEffects([]);
    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setMisses(0);
    setTarget(createTargetFraction(1));
    resetStreak();
    spawnMsRef.current = 0;
    audio.startAmbient();
  }, [audio, resetStreak]);

  useEffect(() => {
    if (phase !== "countdown") return;
    const t = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          setPhase("playing");
          return 0;
        }
        return prev - 1;
      });
    }, 700);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    setPaused(phase === "paused");
    playingRef.current = phase === "playing";
    if (phase === "results") audio.stopAmbient();
  }, [audio, phase, setPaused]);

  const onShoot = useCallback(
    (asteroid: Asteroid) => {
      if (phase !== "playing") return;
      audio.playShoot();
      const correct = areEquivalentFractions(asteroid.fraction, target);
      setAsteroids((prev) => prev.filter((a) => a.id !== asteroid.id));

      if (correct) {
        audio.playHit();
        setHitStop(80);
        const nextCombo = combo + 1;
        setCombo(nextCombo);
        setBestCombo((prev) => Math.max(prev, nextCombo));
        const points = Math.round((100 + level * 24) * comboMultiplier);
        setScore((prev) => prev + points);
        addScore(points);
        setTarget(createTargetFraction(level + (nextCombo > 5 ? 1 : 0)));
        addEffect({ x: asteroid.x, y: asteroid.y, color: "cyan", text: `+${points}` });
        if (nextCombo > 0 && nextCombo % 5 === 0) {
          addEffect({ x: asteroid.x + 4, y: asteroid.y - 8, color: "cyan", text: `${nextCombo} HIT STREAK` });
          audio.playCombo();
          confetti({
            particleCount: 22,
            spread: 35,
            origin: { x: asteroid.x / 100, y: asteroid.y / 100 },
            colors: ["#67e8f9", "#a78bfa", "#22d3ee"],
          });
        }
      } else {
        audio.playWrong();
        setCombo(0);
        setMisses((prev) => prev + 1);
        setScreenShake(260);
        setTimeLeftMs((prev) => Math.max(0, prev - 2200));
        resetStreak();
        addEffect({ x: asteroid.x, y: asteroid.y, color: "rose", text: "MISS -2s" });
      }
    },
    [addEffect, addScore, audio, combo, comboMultiplier, level, phase, resetStreak, target]
  );

  useRafLoop(
    useCallback(
      (deltaMs) => {
        if (phase !== "playing") return;
        if (hitStop > 0) {
          setHitStop((prev) => Math.max(0, prev - deltaMs));
          return;
        }
        if (screenShake > 0) setScreenShake((prev) => Math.max(0, prev - deltaMs));

        setTimeLeftMs((prev) => {
          const next = Math.max(0, prev - deltaMs);
          if (next <= 0) setPhase("results");
          return next;
        });

        spawnMsRef.current += deltaMs;
        if (spawnMsRef.current >= spawnInterval) {
          spawnMsRef.current = 0;
          spawnAsteroid();
        }

        setAsteroids((prev) =>
          prev
            .map((a) => {
              let nextX = a.x + a.vx * (deltaMs / 1000);
              let nextY = a.y + a.vy * (deltaMs / 1000);
              let nextVx = a.vx;
              let nextVy = a.vy;

              if (nextX < PLAY_MARGIN || nextX > FIELD.width - PLAY_MARGIN) {
                nextVx *= -1;
                nextX = Math.max(PLAY_MARGIN, Math.min(FIELD.width - PLAY_MARGIN, nextX));
              }

              if (nextY < 16 || nextY > FIELD.height - PLAY_MARGIN) {
                nextVy *= -1;
                nextY = Math.max(16, Math.min(FIELD.height - PLAY_MARGIN, nextY));
              }

              return {
                ...a,
                x: nextX,
                y: nextY,
                vx: nextVx,
                vy: nextVy,
                rotation: a.rotation + a.rotationSpeed * (deltaMs / 1000),
              };
            })
        );
      },
      [hitStop, phase, screenShake, spawnAsteroid, spawnInterval]
    ),
    phase === "playing"
  );

  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 1.7 + 0.8,
        duration: Math.random() * 2 + 2,
      })),
    []
  );

  const shakeStyle =
    screenShake > 0 ? { transform: `translate(${(Math.random() - 0.5) * 5}px, ${(Math.random() - 0.5) * 5}px)` } : {};

  return (
    <div className="relative w-full h-[700px] md:h-[760px] rounded-[2rem] overflow-hidden border border-white/10 bg-[#050914] shadow-[0_30px_100px_rgba(0,0,0,0.55)]">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(34,211,238,0.16),transparent_40%),radial-gradient(circle_at_80%_78%,rgba(168,85,247,0.22),transparent_36%)]" />
        <div className="absolute inset-0 opacity-70">
          {stars.map((s) => (
            <motion.span
              key={s.id}
              className="absolute bg-white rounded-full"
              style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
              animate={{ opacity: [0.1, 0.8, 0.1] }}
              transition={{ duration: s.duration, repeat: Infinity }}
            />
          ))}
        </div>
      </div>

      <motion.div className="absolute inset-0 z-10 p-3 md:p-5" style={shakeStyle}>
        <div className="h-full rounded-[1.4rem] border border-cyan-200/20 bg-[#020817]/60">
          <header className="px-4 md:px-6 py-3 border-b border-white/10 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="px-3 py-2 rounded-lg border border-white/15 bg-white/5">
                <div className="text-[10px] tracking-[0.18em] text-white/50">SCORE</div>
                <div className="text-xl font-black text-white">{score.toLocaleString()}</div>
              </div>
              <div className="px-3 py-2 rounded-lg border border-white/15 bg-white/5">
                <div className="text-[10px] tracking-[0.18em] text-white/50">LEVEL</div>
                <div className="text-xl font-black text-cyan-300">{level}</div>
              </div>
            </div>

            <div className="text-center rounded-2xl border border-cyan-200/25 bg-cyan-300/10 px-6 py-2 shadow-[0_0_24px_rgba(34,211,238,0.16)]">
              <div className="text-[10px] text-white/55">FIND</div>
              <div className="text-3xl md:text-4xl font-black text-cyan-100 leading-none">{formatFraction(target)}</div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <div className="px-3 py-2 rounded-lg border border-white/15 bg-white/5 text-right">
                <div className="text-[10px] tracking-[0.18em] text-white/50">COMBO</div>
                <div className="text-lg font-black text-fuchsia-200">{combo} x{comboMultiplier.toFixed(1)}</div>
              </div>
              <button
                onClick={() => setPhase((p) => (p === "playing" ? "paused" : p === "paused" ? "playing" : p))}
                className="h-10 w-10 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 transition text-white"
                aria-label="Pause game"
              >
                {phase === "paused" ? <Play className="w-5 h-5 mx-auto" /> : <Pause className="w-5 h-5 mx-auto" />}
              </button>
            </div>
          </header>

          <div className="px-4 md:px-6 py-2.5 flex items-center gap-3">
            <div className="h-2 flex-1 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-300"
                animate={{ width: `${(timeLeftMs / ROUND_MS) * 100}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <div className="min-w-[48px] text-right text-white font-bold tabular-nums">{Math.ceil(timeLeftMs / 1000)}s</div>
            <div
              className={`min-w-[150px] text-right text-xs font-semibold ${
                focusBand === "engaged" ? "text-emerald-300" : focusBand === "distracted" ? "text-amber-300" : "text-rose-300"
              }`}
            >
              Focus {Math.round(state.focusScore)}% ({state.engagementState})
            </div>
          </div>

          <main className="relative h-[calc(100%-102px)]">
            <AnimatePresence>
              {asteroids.map((a) => (
                <motion.button
                  key={a.id}
                  onClick={() => onShoot(a)}
                  whileTap={{ scale: 0.88 }}
                  whileHover={{ scale: 1.06 }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 text-white font-black select-none touch-manipulation"
                  style={{
                    left: `${a.x}%`,
                    top: `${a.y}%`,
                    width: `${a.size}px`,
                    height: `${a.size}px`,
                    transform: `translate(-50%, -50%) rotate(${a.rotation}deg)`,
                    borderColor: a.isTargetEquivalent ? "rgba(34,211,238,0.9)" : "rgba(248,250,252,0.32)",
                    background:
                      "radial-gradient(circle at 35% 22%, rgba(255,255,255,0.26), rgba(30,41,59,0.95) 52%, rgba(2,6,23,1) 100%)",
                    boxShadow: a.isTargetEquivalent ? "0 0 22px rgba(34,211,238,0.35)" : "0 0 12px rgba(255,255,255,0.1)",
                  }}
                >
                  <span className="flex h-full items-center justify-center text-lg md:text-xl">{formatFraction(a.fraction)}</span>
                </motion.button>
              ))}
            </AnimatePresence>

            <AnimatePresence>
              {effects.map((e) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, scale: 0.7, y: 0 }}
                  animate={{ opacity: 1, scale: 1, y: -20 }}
                  exit={{ opacity: 0, y: -30 }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none font-black ${
                    e.color === "cyan" ? "text-cyan-300" : "text-rose-400"
                  }`}
                  style={{ left: `${e.x}%`, top: `${e.y}%` }}
                >
                  {e.text}
                </motion.div>
              ))}
            </AnimatePresence>

            {focusBand !== "engaged" && phase === "playing" && (
              <motion.div
                animate={{ opacity: hintPulse ? 0.55 : 0.85 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full border border-amber-300/45 bg-amber-300/15 text-amber-100 text-sm font-semibold"
              >
                {focusBand === "distracted" ? "Find fractions equal to target for combo boost!" : "Eyes back on screen. You can do this."}
              </motion.div>
            )}
          </main>
        </div>
      </motion.div>

      <AnimatePresence>
        {(phase === "start" || phase === "countdown" || phase === "paused" || phase === "results") && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-30 bg-[#030712]/84 flex items-center justify-center p-6"
          >
            {phase === "start" && (
              <div className="w-full max-w-xl rounded-3xl border border-white/15 bg-[#0b1125]/95 p-7 md:p-9 text-center shadow-[0_28px_80px_rgba(0,0,0,0.58)]">
                <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-cyan-400/15 border border-cyan-300/30 text-cyan-200 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" /> SPEED ROUND
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-3">FractionBlaster</h2>
                <div className="mb-7 rounded-2xl border border-cyan-200/20 bg-cyan-300/10 px-5 py-4">
                  <div className="text-white/50 text-xs mb-1">Find fractions equal to</div>
                  <div className="text-5xl font-black text-cyan-100">{formatFraction(target)}</div>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-8">
                  <MiniStat icon={<Target className="w-4 h-4" />} title="Tap" value="Matches" />
                  <MiniStat icon={<Zap className="w-4 h-4" />} title="Move" value="Fast" />
                  <MiniStat icon={<Pause className="w-4 h-4" />} title="Miss" value="-2s" />
                </div>
                <button
                  onClick={startMission}
                  className="px-10 py-4 rounded-2xl bg-cyan-300 text-black font-black text-lg hover:brightness-110 transition shadow-[0_14px_35px_rgba(34,211,238,0.35)]"
                >
                  Start Mission
                </button>
              </div>
            )}

            {phase === "countdown" && (
              <motion.div
                key={countdown}
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-8xl md:text-9xl font-black text-cyan-200 drop-shadow-[0_0_35px_rgba(103,232,249,0.45)]"
              >
                {countdown || "GO"}
              </motion.div>
            )}

            {phase === "paused" && (
              <div className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#0b1125]/90 p-8 text-center">
                <h3 className="text-4xl font-black text-white mb-3">Paused</h3>
                <p className="text-white/65 mb-6">Mission temporarily halted.</p>
                {tabAwayCount > 0 && <p className="text-amber-300 text-sm mb-6">Tab switched {tabAwayCount} time(s). Stay in mission for best focus score.</p>}
                <button
                  onClick={() => setPhase("playing")}
                  className="px-8 py-3 rounded-xl border border-white/25 bg-white/10 text-white font-semibold hover:bg-white/20 transition"
                >
                  Resume
                </button>
              </div>
            )}

            {phase === "results" && (
              <div className="w-full max-w-2xl rounded-3xl border border-white/15 bg-[#0b1125]/90 p-8 md:p-10 text-center">
                <h3 className="text-4xl font-black text-white mb-2">Mission Complete</h3>
                <p className="text-white/70 mb-7">Great run. Your focus and accuracy fed the engine in real time.</p>
                <div className="grid grid-cols-2 gap-3 mb-7">
                  <ResultStat label="Score" value={score.toLocaleString()} />
                  <ResultStat label="Level" value={String(level)} />
                  <ResultStat label="Best Combo" value={String(bestCombo)} />
                  <ResultStat label="Misses" value={String(misses)} />
                  <ResultStat label="Avg Focus" value={`${Math.round(state.focusScore)}%`} />
                  <ResultStat label="Tab Switches" value={String(tabAwayCount)} />
                </div>
                <button
                  onClick={resetGame}
                  className="px-9 py-3 rounded-xl bg-cyan-300 text-black font-black inline-flex items-center gap-2 hover:brightness-110 transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  Play Again
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MiniStat: React.FC<{ icon: React.ReactNode; title: string; value: string }> = ({ icon, title, value }) => (
  <div className="rounded-xl border border-white/15 bg-white/5 p-3 text-left">
    <div className="text-cyan-200 mb-2">{icon}</div>
    <div className="text-[10px] tracking-[0.18em] text-white/50">{title.toUpperCase()}</div>
    <div className="text-sm font-bold text-white">{value}</div>
  </div>
);

const ResultStat: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-left">
    <div className="text-[10px] tracking-[0.18em] text-white/45">{label.toUpperCase()}</div>
    <div className="text-xl font-black text-white">{value}</div>
  </div>
);
