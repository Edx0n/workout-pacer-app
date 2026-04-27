import express from 'express';
import logRoutes from './routes/logs';
const app = express();
app.use(express.json());
app.use('/api/logs', logRoutes);
export default app;