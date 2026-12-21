import { HttpError } from '../utils/httpError.js';

const REQUIRED = ['name', 'description', 'location', 'type'];
const ALLOWED = [...REQUIRED, 'category'];

export function validateId(req, res, next, value) {
  const id = Number(value);
  if (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(id)) {
    throw new HttpError(400, 'Invalid item ID');
  }
  req.itemId = id;
  next();
}

// partial = true for PATCH: only the fields sent are checked
export const validateItem = ({ partial = false } = {}) => (req, res, next) => {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'A JSON object body is required');
  }
  if (partial) {
    const keys = Object.keys(body);
    if (keys.length === 0) throw new HttpError(400, 'No fields to update');
    const bad = keys.find((key) => !ALLOWED.includes(key));
    if (bad) throw new HttpError(400, `Field cannot be updated: ${bad}`);
  }

  const data = {};
  for (const field of ALLOWED) {
    const optional = partial || field === 'category';
    if (optional && !Object.hasOwn(body, field)) continue;
    const value = typeof body[field] === 'string' ? body[field].trim() : '';
    if (!value) throw new HttpError(400, `A valid ${field} is required`);
    if (field === 'type' && !['lost', 'found'].includes(value)) {
      throw new HttpError(400, 'Type must be "lost" or "found"');
    }
    data[field] = value;
  }
  req.itemData = data;
  next();
};
