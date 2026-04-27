import { Router } from 'express';
import { logs } from '../store/memoryStore';
import { LogSchema } from '../schemas/workout.schema';
const router = Router();
router.get('/', (req, res) => res.json(logs));
router.post('/', (req, res) => {
  const result = LogSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);
  const newLog = { ...result.data, id: Math.random().toString(36).slice(2) };
  logs.push(newLog);
  res.status(201).json(newLog);
});
router.get('/pr', (req, res) => {
  const prs = logs.reduce((acc, log) => {
    if (!acc[log.name] || log.weightKg > acc[log.name].weightKg) acc[log.name] = log;
    return acc;
  }, {} as Record<string, any>);
  res.json(Object.values(prs));
});
export default router;