import express from 'express';
import 'dotenv/config';
import session from 'express-session';
import userRoutes from './routers/userRoutes';
import path from 'path';

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(session({
  secret: 'rbac-secret',
  resave: false,
  saveUninitialized: true
} as any));

// Simulasi login - HARUS setelah session middleware
app.use((req: any, res: any, next: any) => {
  if (!req.session.userId) req.session.userId = 3;
  next();
});

app.get('/', (req, res) => res.redirect('/users'));
app.use('/users', userRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
