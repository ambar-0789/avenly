import { useNavigate } from 'react-router-dom';
import { Zap, Sparkles, BookOpen } from 'lucide-react';
import styles from './GameSelection.module.css';

const games = [
  {
    id: 'word-woods',
    title: 'Word Woods Game',
    description: 'Master spelling and vocabulary through enchanted potion-mixing puzzles',
    icon: BookOpen,
    color: '#8B6F47',
    bgGradient: 'linear-gradient(135deg, #D4A574 0%, #A0826D 100%)',
    path: '/games/word-woods',
    difficulty: 'Beginner to Intermediate',
  },
  {
    id: 'fraction-blaster',
    title: 'Fraction Blaster',
    description: 'Blast through space while mastering fractions and number sense',
    icon: Zap,
    color: '#FF6B9D',
    bgGradient: 'linear-gradient(135deg, #FFB3D9 0%, #FF6B9D 100%)',
    path: '/games/star-quest/play/blaster',
    difficulty: 'Intermediate to Advanced',
  },
  {
    id: 'fraction-builder',
    title: 'Fraction Builder',
    description: 'Build fractions piece by piece and understand part-whole relationships',
    icon: Sparkles,
    color: '#9B59B6',
    bgGradient: 'linear-gradient(135deg, #E1BEE7 0%, #9B59B6 100%)',
    path: '/games/star-quest/play/builder',
    difficulty: 'Intermediate',
  },
];

export default function GameSelection() {
  const navigate = useNavigate();

  const handleGameSelect = (path) => {
    navigate(path);
  };

  const handleBack = () => {
    navigate('/student/subjects');
  };

  return (
    <div className={styles.container}>
      {/* Decorative Background */}
      <div className={styles.bgBlobs}>
        <div className={styles.blob} style={{ '--blob-color': '#f08080' }} />
        <div className={styles.blob} style={{ '--blob-color': '#e86868' }} />
        <div className={styles.blob} style={{ '--blob-color': '#d45555' }} />
      </div>

      <div className={styles.content}>
        <button className={styles.backButton} onClick={handleBack}>
          ← Back to Subjects
        </button>

        <div className={styles.header}>
          <h1 className={styles.title}>Choose Your Game</h1>
          <p className={styles.subtitle}>
            Pick a game to start your learning adventure and earn rewards!
          </p>
        </div>

        <div className={styles.gameGrid}>
          {games.map((game) => {
            const Icon = game.icon;
            return (
              <div
                key={game.id}
                className={styles.gameCard}
                onClick={() => handleGameSelect(game.path)}
                style={{ '--card-color': game.color }}
              >
                <div className={styles.cardBackground} style={{ backgroundImage: game.bgGradient }} />
                
                <div className={styles.cardContent}>
                  <div className={styles.iconWrapper}>
                    <Icon size={48} />
                  </div>

                  <h2 className={styles.gameName}>{game.title}</h2>
                  <p className={styles.gameDescription}>{game.description}</p>

                  <div className={styles.gameMeta}>
                    <span className={styles.difficulty}>{game.difficulty}</span>
                    <span className={styles.playButton}>Play Now →</span>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className={styles.cardOverlay} />
              </div>
            );
          })}
        </div>

        <div className={styles.encouragement}>
          <p>✨ All games help you learn faster while having fun!</p>
        </div>
      </div>
    </div>
  );
}
