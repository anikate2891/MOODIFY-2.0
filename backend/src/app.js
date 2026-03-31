import express from 'express';
import cors from 'cors';
import authRouter from './routes/auth.route.js';
import cookieParser from 'cookie-parser';
const app = express();
app.use(cookieParser());

app.use(cors({
    origin: 'http://localhost:5173', // Frontend URL
    credentials: true // Allow cookies to be sent
}));

app.use(express.json());
app.use('/api/auth', authRouter);

export default app;