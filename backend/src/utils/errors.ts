export class AppError extends Error {
  constructor(public readonly statusCode: number, message: string, public readonly details?: unknown) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
export class BadRequestError extends AppError { constructor(m: string, d?: unknown) { super(400, m, d); } }
export class UnauthorizedError extends AppError { constructor(m = 'Authentication required') { super(401, m); } }
export class ForbiddenError extends AppError { constructor(m = 'Forbidden: insufficient privileges') { super(403, m); } }
export class NotFoundError extends AppError { constructor(m = 'Resource not found') { super(404, m); } }
export class ConflictError extends AppError { constructor(m: string) { super(409, m); } }
