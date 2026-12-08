import { NextFunction, Request, Response } from 'express';
import { AppError } from '../utils/errors';

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ success: false, message: err.message, details: err.details || null });
    return;
  }
  const msg = err instanceof Error ? err.message : 'Unexpected server error';
  res.status(500).json({ success: false, message: msg });
}
