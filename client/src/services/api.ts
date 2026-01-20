import axios from 'axios';
import { ShoppingItem, CreateItemRequest, UpdateItemRequest } from '../types/shoppingItem';

const API_BASE_URL = 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const itemApi = {
  getAllItems: async (): Promise<ShoppingItem[]> => {
    const response = await apiClient.get<ShoppingItem[]>('/items');
    return response.data;
  },

  createItem: async (data: CreateItemRequest): Promise<ShoppingItem> => {
    const response = await apiClient.post<ShoppingItem>('/items', data);
    return response.data;
  },

  updateItem: async (id: string, data: UpdateItemRequest): Promise<ShoppingItem> => {
    const response = await apiClient.put<ShoppingItem>(`/items/${id}`, data);
    return response.data;
  },

  deleteItem: async (id: string): Promise<void> => {
    await apiClient.delete(`/items/${id}`);
  },
};

