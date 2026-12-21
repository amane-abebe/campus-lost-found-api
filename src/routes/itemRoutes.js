import { Router } from 'express';
import * as items from '../controllers/itemController.js';
import { validateId, validateItem } from '../middleware/validateItem.js';
import { demoGuard } from '../middleware/demoGuard.js';

const router = Router();
router.param('id', validateId);

router.get('/', items.list);
router.get('/:id', items.getOne);
router.post('/', validateItem(), items.create);
router.patch('/:id', validateItem({ partial: true }), items.update);
router.patch('/:id/claim', items.claim);
router.delete('/:id', demoGuard, items.remove);

export default router;
