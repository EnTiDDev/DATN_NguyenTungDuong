import { Response } from 'express';

const normalize = (value: unknown): unknown => {
  return JSON.parse(JSON.stringify(value, (_key, val) => {
    if (val && typeof val === 'object' && typeof val.toString === 'function' && val.constructor?.name === 'Decimal') {
      return Number(val.toString());
    }
    return val;
  }));
};

export const successResponse = (res: Response, message: string, data: unknown = null, meta: unknown = null, statusCode = 200) => {
  return res.status(statusCode).json({ success: true, message, data: normalize(data), meta });
};

export const errorResponse = (res: Response, message: string, statusCode = 400, errors: unknown = null) => {
  return res.status(statusCode).json({ success: false, message, errors });
};
