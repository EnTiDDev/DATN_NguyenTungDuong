import { Prisma } from '@prisma/client';

export const toDecimal = (value: number | string | Prisma.Decimal): Prisma.Decimal => new Prisma.Decimal(value);

export const calcExpectedProfit = (amount: Prisma.Decimal, annualRate: Prisma.Decimal, termMonths: number): Prisma.Decimal => {
  return amount.mul(annualRate).div(100).mul(termMonths).div(12);
};

export const asNumber = (value: Prisma.Decimal | number): number => Number(value.toString());
