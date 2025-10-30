import express from 'express';
import { MongoClient } from 'mongodb';
import accountsRouter from './routes/accounts';

const app = express();

app.use(express.json());
app.use('/api/v1', accountsRouter);

// Global error handler for JSON parse errors
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ message: 'Invalid JSON' });
  }
  next(err);
});

export default app;

// MongoDB connection
const MONGODB_URI = 'mongodb://localhost:27017';
const DB_NAME = 'test_repmove';
export const client = new MongoClient(MONGODB_URI);
export const dbPromise = client.connect().then(() => client.db(DB_NAME));
