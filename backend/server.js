const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const crypto = require('crypto');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/avenly_db';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, default: '' },
    email: { type: String, required: true, unique: true, index: true },
    phone: { type: String, default: '' },
    passwordHash: { type: String, default: '' },
    passwordSalt: { type: String, default: '' },
    role: { type: String, default: '' },
    otpCode: { type: String, default: '' },
    otpExpiresAt: { type: Date, default: null },
    verifiedAt: { type: Date, default: null },
    profileCompletion: {
      student: { type: Boolean, default: false },
      teacher: { type: Boolean, default: false },
      guardian: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

const authSessionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    token: { type: String, required: true, unique: true, index: true },
    userAgent: { type: String, default: '' },
    ip: { type: String, default: '' },
    expiresAt: { type: Date, required: true, index: true },
  },
  { timestamps: true }
);

const profileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    role: { type: String, required: true, enum: ['student', 'teacher', 'guardian'], index: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);
profileSchema.index({ userId: 1, role: 1 }, { unique: true });

const gameSessionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: false, index: true },
    studentId: { type: String, required: true, index: true },
    game: { type: String, required: true, index: true },
    levelId: { type: Number, required: false },
    wordsCompleted: { type: Number, default: 0 },
    totalErrors: { type: Number, default: 0 },
    duration: { type: Number, default: 0 },
    wordHistory: { type: Array, default: [] },
    sensorSummary: {
      averageFocus: { type: Number, default: 0 },
      averageEngagement: { type: Number, default: 0 },
      idleRatio: { type: Number, default: 0 },
      scanningRatio: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

const analyticsEventSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: false, index: true },
    studentId: { type: String, required: false, index: true },
    game: { type: String, required: false, index: true },
    eventType: { type: String, required: true, index: true },
    timestamp: { type: Number, required: true },
    focusScore: { type: Number, default: 0 },
    engagementScore: { type: Number, default: 0 },
    focusState: { type: String, default: 'idle' },
    interactionPattern: { type: String, default: 'idle' },
    cursor: { type: mongoose.Schema.Types.Mixed, default: {} },
    gaze: { type: mongoose.Schema.Types.Mixed, default: null },
    payload: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
const AuthSession = mongoose.model('AuthSession', authSessionSchema);
const Profile = mongoose.model('Profile', profileSchema);
const GameSession = mongoose.model('GameSession', gameSessionSchema);
const AnalyticsEvent = mongoose.model('AnalyticsEvent', analyticsEventSchema);

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.pbkdf2Sync(password, salt, 150000, 64, 'sha512').toString('hex');
  return { hash, salt };
}

async function authMiddleware(req, res, next) {
  const raw = req.headers.authorization || '';
  const token = raw.startsWith('Bearer ') ? raw.slice(7) : '';
  if (!token) return res.status(401).json({ message: 'Missing auth token' });

  const session = await AuthSession.findOne({ token, expiresAt: { $gt: new Date() } });
  if (!session) return res.status(401).json({ message: 'Invalid or expired session' });

  const user = await User.findById(session.userId);
  if (!user) return res.status(401).json({ message: 'User not found' });

  req.auth = { user, session };
  next();
}

function issueOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function issueToken() {
  return crypto.randomBytes(32).toString('hex');
}

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'avenly-backend' }));

app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name = '', email = '', phone = '' } = req.body || {};
    if (!email.trim()) return res.status(400).json({ message: 'Email is required' });

    const otpCode = issueOtp();
    const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

    const user = await User.findOneAndUpdate(
      { email: email.trim().toLowerCase() },
      {
        $set: {
          name: name.trim(),
          phone: phone.trim(),
          otpCode,
          otpExpiresAt,
        },
        $setOnInsert: {
          verifiedAt: null,
          passwordHash: '',
          passwordSalt: '',
        },
      },
      { upsert: true, new: true }
    );

    return res.status(201).json({ message: 'Signup initiated. OTP generated.', userId: user._id, email: user.email, devOtp: otpCode });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to start signup', error: String(error) });
  }
});

app.post('/api/auth/verify-otp', async (req, res) => {
  const { email = '', otp = '' } = req.body || {};
  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user) return res.status(404).json({ message: 'User not found' });

  if (!user.otpCode || !user.otpExpiresAt || user.otpExpiresAt.getTime() < Date.now()) return res.status(400).json({ message: 'OTP expired. Please sign up again.' });
  if (user.otpCode !== otp.trim()) return res.status(400).json({ message: 'Invalid OTP' });

  user.verifiedAt = new Date();
  user.otpCode = '';
  user.otpExpiresAt = null;
  await user.save();

  return res.json({ message: 'OTP verified' });
});

app.post('/api/auth/set-password', async (req, res) => {
  const { email = '', password = '' } = req.body || {};
  if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });

  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user) return res.status(404).json({ message: 'User not found' });
  if (!user.verifiedAt) return res.status(400).json({ message: 'Please verify OTP first' });

  const { hash, salt } = hashPassword(password);
  user.passwordHash = hash;
  user.passwordSalt = salt;
  await user.save();

  const token = issueToken();
  await AuthSession.create({ userId: user._id, token, userAgent: '', ip: '', expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });

  return res.json({ token, user: { id: user._id, email: user.email, name: user.name } });
});

app.post('/api/auth/login', async (req, res) => {
  const { email = '', password = '' } = req.body || {};
  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user || !user.passwordHash || !user.passwordSalt) return res.status(401).json({ message: 'Invalid credentials' });

  const { hash } = hashPassword(password, user.passwordSalt);
  if (hash !== user.passwordHash) return res.status(401).json({ message: 'Invalid credentials' });

  const token = issueToken();
  await AuthSession.create({ userId: user._id, token, userAgent: req.headers['user-agent'] || '', ip: req.ip || '', expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });

  return res.json({ token, user: { id: user._id, email: user.email, name: user.name } });
});

app.get('/api/auth/me', authMiddleware, async (req, res) => {
  const user = req.auth.user;
  return res.json({ user: { id: user._id, email: user.email, name: user.name, profileCompletion: user.profileCompletion } });
});

app.post('/api/profiles/:role', authMiddleware, async (req, res) => {
  const { role } = req.params;
  if (!['student', 'teacher', 'guardian'].includes(role)) return res.status(400).json({ message: 'Invalid role' });

  const profile = await Profile.findOneAndUpdate({ userId: req.auth.user._id, role }, { $set: { data: req.body || {} } }, { upsert: true, new: true });

  req.auth.user.profileCompletion[role] = true;
  req.auth.user.role = role;
  await req.auth.user.save();

  return res.status(201).json({ message: 'Profile saved', profile });
});

app.get('/api/profiles/:role', authMiddleware, async (req, res) => {
  const profile = await Profile.findOne({ userId: req.auth.user._id, role: req.params.role });
  return res.json({ profile: profile?.data || null });
});

function computeWordWoodsAdjustment(payload = {}) {
  const errorsOnWord = Number(payload.errorsOnWord || 0);
  const totalErrorsSession = Number(payload.totalErrorsSession || 0);
  const sessionDuration = Number(payload.sessionDuration || 0);
  const recentHistory = Array.isArray(payload.recentHistory) ? payload.recentHistory : [];

  const base = { difficulty: 'normal', showDecoys: true, maxDecoys: 3, autoHint: false, twoChoiceMode: false, encourageExtra: false, message: null };

  const isFatigued = sessionDuration > 600 && totalErrorsSession > 5;
  if (isFatigued) return { ...base, difficulty: 'easy', showDecoys: false, autoHint: true, encourageExtra: true, message: "You've been working hard. Let's ease up." };
  if (errorsOnWord >= 4) return { ...base, difficulty: 'easy', showDecoys: false, maxDecoys: 0, autoHint: true, twoChoiceMode: true, message: 'Two-choice assist enabled.' };
  if (errorsOnWord >= 2) return { ...base, difficulty: 'easy', showDecoys: false, maxDecoys: 0, encourageExtra: true };

  const last3 = recentHistory.slice(-3);
  const onARoll = last3.length === 3 && last3.every((w) => Number(w.errors || 0) === 0);
  if (onARoll) return { ...base, difficulty: 'hard', showDecoys: true, maxDecoys: 4, message: 'Challenge level increased.' };

  return base;
}

app.post('/api/games/word-woods/adjust', authMiddleware, async (req, res) => {
  return res.json(computeWordWoodsAdjustment(req.body || {}));
});

app.post('/api/games/word-woods/session', authMiddleware, async (req, res) => {
  const payload = req.body || {};
  const doc = await GameSession.create({
    userId: req.auth.user._id,
    studentId: payload.studentId || `user_${req.auth.user._id}`,
    game: payload.game || 'word-woods',
    levelId: payload.levelId,
    wordsCompleted: payload.wordsCompleted || 0,
    totalErrors: payload.totalErrors || 0,
    duration: payload.duration || 0,
    wordHistory: payload.wordHistory || [],
    sensorSummary: payload.sensorSummary || {},
  });
  return res.status(201).json({ message: 'Session saved', id: doc._id });
});

app.get('/api/games/word-woods/history/:studentId', authMiddleware, async (req, res) => {
  const rows = await GameSession.find({ userId: req.auth.user._id, studentId: req.params.studentId, game: 'word-woods' }).sort({ createdAt: -1 }).limit(50);
  return res.json(rows);
});

app.post('/api/analytics/events', authMiddleware, async (req, res) => {
  const events = Array.isArray(req.body?.events) ? req.body.events : [req.body];
  const normalized = events.filter(Boolean).map((event) => ({
    userId: req.auth.user._id,
    studentId: event.studentId || `user_${req.auth.user._id}`,
    game: event.game || 'unknown',
    eventType: event.eventType || 'telemetry',
    timestamp: Number(event.timestamp || Date.now()),
    focusScore: Number(event.focusScore || 0),
    engagementScore: Number(event.engagementScore || 0),
    focusState: event.focusState || 'idle',
    interactionPattern: event.interactionPattern || 'idle',
    cursor: event.cursor || {},
    gaze: event.gaze || null,
    payload: event.payload || {},
  }));

  if (!normalized.length) return res.status(400).json({ message: 'No events provided' });
  await AnalyticsEvent.insertMany(normalized);
  return res.status(201).json({ message: 'Events stored', count: normalized.length });
});

app.get('/api/dashboards/teacher', authMiddleware, async (_req, res) => {
  const events = await AnalyticsEvent.find({}).sort({ createdAt: -1 }).limit(500);
  const byStudent = new Map();

  events.forEach((event) => {
    const key = event.studentId || 'unknown';
    if (!byStudent.has(key)) byStudent.set(key, []);
    byStudent.get(key).push(event);
  });

  const students = Array.from(byStudent.entries()).map(([studentId, rows]) => {
    const avgFocus = rows.reduce((a, r) => a + (r.focusScore || 0), 0) / rows.length;
    const latest = rows[0];
    return {
      studentId,
      attention: Math.round(avgFocus),
      distracted: (latest?.focusState || 'idle') !== 'engaged',
      emotion: latest?.focusState || 'idle',
    };
  });

  const averageFocus = students.length ? Math.round(students.reduce((a, s) => a + s.attention, 0) / students.length) : 0;
  return res.json({ activeStudents: students.length, averageFocus, distractedCount: students.filter((s) => s.distracted).length, students });
});

app.get('/api/dashboards/parent', authMiddleware, async (req, res) => {
  const rows = await AnalyticsEvent.find({ userId: req.auth.user._id }).sort({ createdAt: -1 }).limit(300);
  const averageFocus = rows.length ? Math.round(rows.reduce((a, r) => a + (r.focusScore || 0), 0) / rows.length) : 0;
  const averageEngagement = rows.length ? Math.round(rows.reduce((a, r) => a + (r.engagementScore || 0), 0) / rows.length) : 0;
  const lessonsCompleted = await GameSession.countDocuments({ userId: req.auth.user._id });

  return res.json({
    focusScore: averageFocus,
    engagementScore: averageEngagement,
    studyTimeMinutes: Math.round(lessonsCompleted * 12.5),
    lessonsCompleted,
    recentStates: rows.slice(0, 12).map((r) => ({ focusScore: r.focusScore, engagementScore: r.engagementScore, at: r.timestamp })),
  });
});

app.get('/api/dashboards/student', authMiddleware, async (req, res) => {
  const profile = await Profile.findOne({ userId: req.auth.user._id, role: 'student' });
  const sessions = await GameSession.find({ userId: req.auth.user._id }).sort({ createdAt: -1 }).limit(20);
  const events = await AnalyticsEvent.find({ userId: req.auth.user._id }).sort({ createdAt: -1 }).limit(200);
  const avgFocus = events.length ? Math.round(events.reduce((a, r) => a + (r.focusScore || 0), 0) / events.length) : 0;

  return res.json({ profile: profile?.data || null, sessions, analytics: { averageFocus: avgFocus, events: events.slice(0, 40) } });
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
