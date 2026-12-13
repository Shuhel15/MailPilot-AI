import {z} from 'zod';

export const emailSchema = z.object({
  subject: z.string().min(1),
  body:z.string().min(1)
})