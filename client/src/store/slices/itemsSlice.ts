import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ShoppingItem, CreateItemRequest, UpdateItemRequest } from '../../types/shoppingItem';
import { itemApi } from '../../services/api';

interface ItemsState {
  items: ShoppingItem[];
  loading: boolean;
  error: string | null;
}

const initialState: ItemsState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchItems = createAsyncThunk('items/fetchItems', async () => {
  return itemApi.getAllItems();
});

export const createItem = createAsyncThunk(
  'items/createItem',
  async (data: CreateItemRequest) => {
    return itemApi.createItem(data);
  }
);

export const updateItem = createAsyncThunk(
  'items/updateItem',
  async ({ id, data }: { id: string; data: UpdateItemRequest }) => {
    return itemApi.updateItem(id, data);
  }
);

export const deleteItem = createAsyncThunk('items/deleteItem', async (id: string) => {
  await itemApi.deleteItem(id);
  return id;
});

const itemsSlice = createSlice({
  name: 'items',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItems.fulfilled, (state, action: PayloadAction<ShoppingItem[]>) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch items';
      })
      .addCase(createItem.fulfilled, (state, action: PayloadAction<ShoppingItem>) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateItem.fulfilled, (state, action: PayloadAction<ShoppingItem>) => {
        const index = state.items.findIndex((item) => item._id === action.payload._id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteItem.fulfilled, (state, action: PayloadAction<string>) => {
        state.items = state.items.filter((item) => item._id !== action.payload);
      });
  },
});

export default itemsSlice.reducer;

