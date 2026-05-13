import 'dotenv/config';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import session from 'express-session';
import methodOverride from 'method-override';
import { attachViewData } from './middleware/view-data.js';
import authRoutes from './routes/auth-routes.js';
import executiveRoutes from './routes/executive-routes.js';
import representativeRoutes from './routes/representative-routes.js';
import studentRoutes from './routes/student-routes.js';
import accountRoutes from './routes/account-routes.js';
import apiRoutes from './routes/api-routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(
  session({
    secret: process.env.SESSION_SECRET || process.env.JWT_SECRET || 'syncclear-dev-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax' }
  })
);
app.use((req, res, next) => {
  req.flash = (type, message) => {
    if (message === undefined) {
      const messages = req.session.flash?.[type] || [];
      if (req.session.flash) req.session.flash[type] = [];
      return messages;
    }

    req.session.flash ||= {};
    req.session.flash[type] ||= [];
    req.session.flash[type].push(message);
    return req.session.flash[type];
  };
  next();
});
app.use(attachViewData);

app.use('/css', express.static(path.join(__dirname, '..', 'css')));
app.use('/js', express.static(path.join(__dirname, '..', 'js')));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));
app.use('/public', express.static(path.join(__dirname, '..', 'public')));

app.use('/', authRoutes);
app.use('/executive', executiveRoutes);
app.use('/representative', representativeRoutes);
app.use('/student', studentRoutes);
app.use('/account', accountRoutes);
app.use('/api', apiRoutes);

app.use((req, res) => {
  res.status(404).render('error', { title: 'Not Found', message: 'Page not found.' });
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).render('error', { title: 'Server Error', message: 'Something went wrong.' });
});

app.listen(port, () => {
  console.log(`SyncClear Node app running at http://127.0.0.1:${port}`);
});
