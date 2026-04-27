import { z } from 'zod';
export const LogSchema = z.object({
  name: z.string().min(1),
  sets: z.number().positive(),
  reps: z.number().positive(),
  weightKg: z.number().nonnegative(),
  date: z.string().datetime()
});