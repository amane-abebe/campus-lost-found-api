import { HttpError } from '../utils/httpError.js';

// Demonstration only, NOT authentication: the role is set on the server.
export function demoGuard(req, res, next) {
  if (process.env.DEMO_ROLE !== 'admin') throw new HttpError(403, 'Admin access required');
  next();
}
