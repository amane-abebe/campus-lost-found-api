import * as service from '../services/itemService.js';
import { HttpError } from '../utils/httpError.js';

const FILTERS = { type: ['lost', 'found'], status: ['open', 'claimed'] };

export function list(req, res) {
  for (const [key, value] of Object.entries(req.query)) {
    if (!Object.hasOwn(FILTERS, key) || !FILTERS[key].includes(value)) {
      throw new HttpError(400, `Invalid query parameter: ${key}`);
    }
  }
  res.json(service.listItems(req.query));
}

export const getOne = (req, res) => res.json(service.getItem(req.itemId));
export const create = (req, res) => res.status(201).json(service.createItem(req.itemData));
export const update = (req, res) => res.json(service.updateItem(req.itemId, req.itemData));
export const claim = (req, res) => res.json(service.claimItem(req.itemId));

export function remove(req, res) {
  service.deleteItem(req.itemId);
  res.status(204).end();
}
