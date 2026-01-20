import { Router } from 'express';
import { ItemController } from '../controllers/itemController';

const router = Router();
const itemController = new ItemController();

router.get('/', (req, res, next) => itemController.getAllItems(req, res, next));
router.post('/', (req, res, next) => itemController.createItem(req, res, next));
router.put('/:id', (req, res, next) => itemController.updateItem(req, res, next));
router.delete('/:id', (req, res, next) => itemController.deleteItem(req, res, next));

export { router as itemRoutes };

