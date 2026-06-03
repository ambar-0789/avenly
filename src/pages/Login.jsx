import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/ui/Navbar';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import styles from './auth.module.css';
import { api, setAuthSession } from '../lib/api';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleLogin(e) {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter email and password.');
      return;
    }

    try {
      const data = await api.login({ email: email.trim(), password: password.trim() });
      setAuthSession({ token: data.token, user: data.user });
      sessionStorage.setItem('av_authed', '1');
      navigate('/profile/create');
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  }

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <Card variant="elevated" className={styles.card}>
          <div className={styles.cardHeader}>
            <h1 className={styles.heading}>Welcome Back</h1>
            <p className={styles.sub}>Login to continue your learning journey</p>
          </div>
          <form onSubmit={handleLogin} className={styles['card-right']}>
            <Input label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
            <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
            {error && <div className={styles.error} role="alert">{error}</div>}
            <Button type="submit" variant="primary" className={styles.btn}>Login</Button>
          </form>
          <div className={styles.cardFooter}>
            <p className={styles.sub}>Don&apos;t have an account? <Link to="/signin" className={styles['nav-link']}>Create Account</Link></p>
          </div>
        </Card>
      </main>
    </div>
  );
}
