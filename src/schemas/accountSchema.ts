import { baseModelSchema } from './baseModelSchema';
import { accountPayloadSchema } from './accountPayloadSchema';

export const accountSchema = accountPayloadSchema.merge(baseModelSchema);
