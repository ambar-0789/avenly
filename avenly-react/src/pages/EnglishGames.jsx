import { Trees, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import styles from './LearningPath.module.css'

const games = [
  {
    title: 'Word Woods',
    note:  'Spell words by mixing magical potions.',
    icon:  Trees,
    path:  '/games/word-woods',
  },
]

export default function EnglishGames() {
  const navigate = useNavigate()

  return (
    <main className={styles.page}>
      <section className={styles.shell}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate('/student/subjects')}
        >
          <ArrowLeft size={18} />
          Subjects
        </button>

        <div className={styles.header}>
          <p className={styles.kicker}>English missions</p>
          <h1>Pick an English game</h1>
        </div>

        <div className={styles.gameGrid}>
          {games.map((game) => {
            const Icon = game.icon
            return (
              <button
                key={game.title}
                type="button"
                className={styles.gameCard}
                onClick={() => navigate(game.path)}
              >
                <span className={styles.iconWrap}>
                  <Icon size={38} strokeWidth={2.4} />
                </span>
                <span className={styles.cardTitle}>{game.title}</span>
                <span className={styles.cardNote}>{game.note}</span>
                <span className={styles.playLabel}>Start Word Woods</span>
              </button>
            )
          })}
        </div>
      </section>
    </main>
  )
}
