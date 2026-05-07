import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

export const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

app.use(helmet());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});
