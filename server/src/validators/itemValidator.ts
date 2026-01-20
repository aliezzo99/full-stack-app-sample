import { z } from 'zod';
import mongoose from 'mongoose';

const objectIdSchema = z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
  message: 'Invalid item ID',
});

export const itemValidationSchemas = {
  create: z.object({
    name: z.string().min(1, 'Name is required').max(200, 'Name is too long'),
  }),
  update: z.object({
    bought: z.boolean(),
  }),
  id: objectIdSchema,
};

