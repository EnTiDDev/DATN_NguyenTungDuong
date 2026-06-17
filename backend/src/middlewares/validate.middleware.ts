import { NextFunction, Request, Response } from 'express';
import { AnyZodObject, ZodError } from 'zod';
import { errorResponse } from '../utils/apiResponse';

export const validate = (schema: AnyZodObject) => (req: Request, res: Response, next: NextFunction) => {
  try {
    schema.parse({ body: req.body, query: req.query, params: req.params });
    return next();
  } catch (error) {
    if (error instanceof ZodError) {
      return errorResponse(res, 'Dữ liệu không hợp lệ', 422, error.flatten());
    }
    return errorResponse(res, 'Dữ liệu không hợp lệ', 422);
  }
};
