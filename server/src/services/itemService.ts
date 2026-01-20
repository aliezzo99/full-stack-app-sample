import { ShoppingItem, IShoppingItem } from '../models/ShoppingItem';

export class ItemService {
  async getAllItems(): Promise<IShoppingItem[]> {
    return ShoppingItem.find().sort({ createdAt: -1 });
  }

  async createItem(name: string): Promise<IShoppingItem> {
    const item = new ShoppingItem({ name });
    return item.save();
  }

  async updateItem(id: string, bought: boolean): Promise<IShoppingItem | null> {
    return ShoppingItem.findByIdAndUpdate(
      id,
      { bought },
      { new: true }
    );
  }

  async deleteItem(id: string): Promise<boolean> {
    const result = await ShoppingItem.findByIdAndDelete(id);
    return !!result;
  }

  async getItemById(id: string): Promise<IShoppingItem | null> {
    return ShoppingItem.findById(id);
  }
}

