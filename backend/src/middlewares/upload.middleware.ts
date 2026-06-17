import { Request, Response, NextFunction } from 'express';

export const fakeUploadMiddleware = (req: Request, _res: Response, next: NextFunction) => {
  req.body.avatarUrl = req.body.avatarUrl || 'https://api.dicebear.com/7.x/initials/svg?seed=EasyInvest';
  next();
};
