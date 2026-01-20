import { Request, Response, NextFunction } from 'express';
import { ItemService } from '../services/itemService';
import { itemValidationSchemas } from '../validators/itemValidator';

const itemService = new ItemService();

export class ItemController {
  async getAllItems(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const items = await itemService.getAllItems();
      res.json(items);
    } catch (error) {
      next(error);
    }
  }

  async createItem(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const validatedData = itemValidationSchemas.create.parse(req.body);
      const item = await itemService.createItem(validatedData.name);
      res.status(201).json(item);
    } catch (error) {
      next(error);
    }
  }

  async updateItem(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const validatedData = itemValidationSchemas.update.parse(req.body);
      const item = await itemService.updateItem(id, validatedData.bought);
      
      if (!item) {
        res.status(404).json({ error: 'Item not found' });
        return;
      }
      
      res.json(item);
    } catch (error) {
      next(error);
    }
  }

  async deleteItem(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const deleted = await itemService.deleteItem(id);
      
      if (!deleted) {
        res.status(404).json({ error: 'Item not found' });
        return;
      }
      
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

