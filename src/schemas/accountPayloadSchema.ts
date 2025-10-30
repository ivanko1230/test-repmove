import { z } from 'zod';

export const accountPayloadSchema = z.object({
  name: z.string(),
  scope: z.enum(['account', 'prospect', 'child']),
});
