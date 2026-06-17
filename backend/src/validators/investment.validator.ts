import { z } from 'zod';

export const investmentCreateValidator = z.object({
  body: z.object({ productId: z.coerce.number().int().positive(), amount: z.coerce.number().positive() })
});

export const calculateProfitValidator = z.object({
  body: z.object({ productId: z.coerce.number().int().positive(), amount: z.coerce.number().positive() })
});
