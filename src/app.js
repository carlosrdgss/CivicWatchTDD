import express from 'express';
import session from 'express-session';
import flash from 'connect-flash';
import cors from 'cors';
import authRoutes from './modules/auth/auth.routes.js';
import politicianRoutes from './modules/politician/politician.routes.js';
import proposalRoutes from './modules/proposal/proposal.routes.js';
import commentRoutes from './modules/comment/comment.routes.js';
import adminRoutes from './modules/admin/admin.routes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('src/public'));
app.use(session({ secret: process.env.SESSION_SECRET || 'dev-secret', resave: false, saveUninitialized: false }));
app.use(flash());

app.get('/status', (req, res) => {
  res.json({ app: 'CivicWatch', status: 'online' });
});
app.use('/api/auth', authRoutes);
app.use('/api/politicians', politicianRoutes);
app.use('/api/proposals', proposalRoutes);
app.use('/api', commentRoutes);
app.use('/api/admin', adminRoutes);
export default app;
