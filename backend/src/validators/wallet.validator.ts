import { z } from 'zod';

export const moneySchema = z.coerce.number().positive('Số tiền phải lớn hơn 0');

export const depositValidator = z.object({ body: z.object({ amount: moneySchema }) });
export const withdrawValidator = z.object({
  body: z.object({ amount: moneySchema, bankName: z.string().min(2), bankAccount: z.string().min(4) })
});
export const transferValidator = z.object({
  body: z.object({ receiver: z.string().min(3), amount: moneySchema, content: z.string().optional() })
});
