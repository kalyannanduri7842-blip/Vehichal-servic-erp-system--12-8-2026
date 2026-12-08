import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { AccountStatus, UserRole } from '../constants/enums';
import { User } from '../models';
import { ForbiddenError, UnauthorizedError } from '../utils/errors';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  branchId?: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export async function authenticate(req: Request, _res: Response, next: NextFunction): Promise<void> {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) throw new UnauthorizedError('Missing Bearer access token');
    const decoded = jwt.verify(auth.slice(7), env.jwtAccessSecret) as { sub: string };
    const user = await User.findById(decoded.sub).select('fullName email role status branchId');
    if (!user) throw new UnauthorizedError('User not found');
    if (user.status !== AccountStatus.ACTIVE) throw new ForbiddenError('Account suspended');

    req.user = {
      id: String(user._id),
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      branchId: user.branchId ? String(user.branchId) : undefined,
    };
    next();
  } catch (err) {
    next(err instanceof UnauthorizedError || err instanceof ForbiddenError ? err : new UnauthorizedError('Invalid token'));
  }
}

export function authorize(...roles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) { next(new UnauthorizedError()); return; }
    if (!roles.includes(req.user.role)) {
      next(new ForbiddenError(`Role ${req.user.role} cannot access this resource`));
      return;
    }
    next();
  };
}
