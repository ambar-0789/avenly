import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import BlobMini from '../components/BlobMini'
import styles from './auth.module.css'
import { api, setAuthSession } from '../lib/api'

export default function SetPassword() {
  const navigate = useNavigate()
  const [pw, setPw] = useState('')
  const [pwc, setPwc] = useState('')
  const [error, setError] = useState('')

  const email = sessionStorage.getItem('av_email')
  if (!email) return <Navigate to="/signin" replace />

  async function handleConfirm() {
    setError('')
    if (!pw || !pwc) return setError('Please fill in both fields.')
    if (pw.length < 6) return setError('Password must be at least 6 characters.')
    if (pw !== pwc) return setError('Passwords do not match.')

    try {
      const data = await api.setPassword({ email, password: pw })
      setAuthSession({ token: data.token, user: data.user })
      sessionStorage.setItem('av_authed', '1')
      navigate('/profile/create')
    } catch (err) {
      setError(err.message || 'Failed to set password')
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}><Link to="/" className={styles.brand}><BlobMini /><span className={styles['brand-name']}>Avenly</span></Link></header>
      <main className={styles.main}>
        <div className={styles.card}>
          <div className={styles['card-left']}><h1 className={styles.heading}>Set Password</h1><p className={styles.sub}>Secure your account to continue.</p></div>
          <div className={styles['card-right']}>
            <input className={styles.input} type="password" placeholder="Password" value={pw} onChange={e => setPw(e.target.value)} />
            <input className={styles.input} type="password" placeholder="Confirm Password" value={pwc} onChange={e => setPwc(e.target.value)} />
            <button className={styles.btn} onClick={handleConfirm}>Confirm</button>
            <p className={styles.error}>{error}</p>
          </div>
        </div>
      </main>
      <div className={styles.scallop} aria-hidden="true"></div>
    </div>
  )
}
