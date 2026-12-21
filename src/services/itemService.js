import { HttpError } from '../utils/httpError.js';

const seed = [
  ['Black Backpack', 'Black bag with a blue notebook inside', 'Main Library', 'lost', '2026-12-10'],
  ['Student ID Holder', 'Green holder with a bus card', 'Cafeteria', 'found', '2026-12-11'],
  ['Laptop Charger', 'Black 45W charger', 'Lab 204', 'found', '2026-12-13'],
  ['Calculus Notebook', 'Red spiral notebook', 'Lecture Hall B', 'lost', '2026-12-14'],
  ['Dorm Keys', 'Three keys on a yellow ring', 'Sports Field', 'lost', '2026-12-15'],
  ['Water Bottle', 'Steel bottle with stickers', 'Main Gate', 'found', '2026-12-16'],
];

const items = seed.map(([name, description, location, type, dateReported], i) => (
  { id: i + 1, name, description, location, type, status: 'open', dateReported }
));
let nextId = items.length + 1;

export function listItems({ type, status } = {}) {
  return items.filter((item) =>
    (!type || item.type === type) && (!status || item.status === status));
}

export function getItem(id) {
  const item = items.find((i) => i.id === id);
  if (!item) throw new HttpError(404, 'Item not found');
  return item;
}

export function createItem(data) {
  const item = {
    id: nextId++,
    ...data,
    status: 'open',
    dateReported: new Date().toISOString().slice(0, 10),
  };
  items.push(item);
  return item;
}

export function updateItem(id, changes) {
  return Object.assign(getItem(id), changes);
}

export function claimItem(id) {
  const item = getItem(id);
  if (item.status !== 'open') throw new HttpError(409, 'Item already claimed');
  item.status = 'claimed';
  return item;
}

export function deleteItem(id) {
  items.splice(items.indexOf(getItem(id)), 1);
}
