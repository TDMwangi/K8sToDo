import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';

import todoRoutes from './routes/todos';
import { connectDB } from './connection/db';

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (_, res) => {
  res.status(200).send('OK');
});

// Routes
app.use('/api/todos', todoRoutes);

const PORT = process.env.PORT;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
