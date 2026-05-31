// src/pages/Login.jsx

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { Navbar } from '../components/ui/Navbar';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

import styles from './auth.module.css';

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');

  function handleLogin(e) {

    e.preventDefault();

    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter email and password.');
      return;
    }

    // Static login flow only: no backend request.
    sessionStorage.setItem('av_user', JSON.stringify({ email: email.trim() }));
    navigate('/profile/create');
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-calm-bg-top to-calm-bg-bot">

      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-12 flex flex-col items-center justify-center min-h-[calc(100vh-140px)]">

        <Card
          variant="elevated"
          className="w-full max-w-lg bg-white p-8 md:p-10 rounded-[2.5rem]"
        >

          <div className="text-center mb-8">

            <h1 className="text-3xl font-extrabold text-calm-text">
              Welcome Back
            </h1>

            <p className="text-sm text-calm-muted mt-1.5">
              Login to continue your learning journey
            </p>

          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            <Input
              label="Email Address"
              type="email"
              placeholder="e.g. alex@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />

            {error && (
              <div
                className="p-3.5 bg-red-50 border border-red-200 text-red-600 rounded-2xl text-xs font-semibold"
                role="alert"
              >
                {error}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              className="w-full py-4 text-base mt-2"
            >
              Login
            </Button>

          </form>

          <div className="mt-6 text-center">

            <p className="text-xs text-calm-muted">

              Don&apos;t have an account?{' '}

              <Link
                to="/signin"
                className="text-calm-primary font-bold hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-calm-primary rounded"
              >
                Create Account
              </Link>

            </p>

          </div>

        </Card>

      </main>

    </div>
  );
}
