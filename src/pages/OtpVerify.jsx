import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import BlobMini from '../components/BlobMini'
import styles from './auth.module.css'
import { api } from '../lib/api'

export default function OtpVerify() {
  const navigate = useNavigate()
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')

  const email = sessionStorage.getItem('av_email')
  if (!email) return <Navigate to="/signin" replace />

  async function handleVerify() {
    if (!otp.trim()) {
      setError('Please enter the OTP.')
      return
    }

    try {
      await api.verifyOtp({ email, otp: otp.trim() })
      navigate('/signin/password')
    } catch (err) {
      setError(err.message || 'Invalid OTP')
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}><Link to="/" className={styles.brand}><BlobMini /><span className={styles['brand-name']}>Avenly</span></Link></header>
      <main className={styles.main}>
        <div className={styles.card}>
          <div className={styles['card-left']}><h1 className={styles.heading}>Verify OTP</h1><p className={styles.sub}>Enter the code sent to your email.</p></div>
          <div className={styles['card-right']}>
            <p className={styles['field-label']}>OTP</p>
            <input className={styles.input} type="text" maxLength={6} value={otp} onChange={e => setOtp(e.target.value)} />
            <button className={styles.btn} onClick={handleVerify}>Verify</button>
            <p className={styles.error}>{error || (sessionStorage.getItem('av_dev_otp') ? `Dev OTP: ${sessionStorage.getItem('av_dev_otp')}` : '')}</p>
          </div>
        </div>
      </main>
      <div className={styles.scallop} aria-hidden="true"></div>
    </div>
  )
}
