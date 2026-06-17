import { z } from 'zod';

export const productCreateValidator = z.object({
  body: z.object({
    name: z.string().min(2),
    code: z.string().min(2),
    categoryId: z.coerce.number().int().positive(),
    shortDescription: z.string().min(5),
    detailDescription: z.string().min(5),
    annualRate: z.coerce.number().nonnegative(),
    termMonths: z.coerce.number().int().positive(),
    minAmount: z.coerce.number().positive(),
    maxAmount: z.coerce.number().positive(),
    imageUrl: z.string().optional(),
    riskLevel: z.enum(['LOW', 'MEDIUM', 'HIGH']).default('LOW'),
    status: z.enum(['ACTIVE', 'HIDDEN', 'DELETED']).default('ACTIVE')
  })
});

export const productUpdateValidator = productCreateValidator.partial();
