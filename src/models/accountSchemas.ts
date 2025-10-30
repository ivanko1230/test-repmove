import { z } from 'zod';

export const ScopeEnum = z.enum(['account', 'prospect', 'child']);

export const baseModelSchema = z.object({
  createdAt: z.date(),
  updatedAt: z.date()
});

export const createOrUpdateAccountSchema = z.object({
  name: z.string(),
  scope: ScopeEnum
});

export const accountSchema = baseModelSchema.merge(createOrUpdateAccountSchema);

export type Account = z.infer<typeof accountSchema>;
export type AccountCreateOrUpdate = z.infer<typeof createOrUpdateAccountSchema>;
