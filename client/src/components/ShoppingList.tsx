import { useAppSelector, useAppDispatch } from '../hooks/redux';
import { updateItem, deleteItem } from '../store/slices/itemsSlice';
import { useNotification } from './NotificationProvider';
import ShoppingListItem from './ShoppingListItem';
import { Box, Paper, Typography, CircularProgress } from '@mui/material';

const ShoppingList = () => {
  const { items, loading } = useAppSelector((state) => state.items);
  const dispatch = useAppDispatch();
  const { showSuccess, showError } = useNotification();

  const handleToggleBought = async (id: string, currentBought: boolean) => {
    try {
      await dispatch(updateItem({ id, data: { bought: !currentBought } })).unwrap();
      showSuccess(`Item marked as ${!currentBought ? 'purchased' : 'not purchased'}`);
    } catch (error) {
      showError('Failed to update item');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await dispatch(deleteItem(id)).unwrap();
      showSuccess('Item deleted successfully');
    } catch (error) {
      showError('Failed to delete item');
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (items.length === 0) {
    return (
      <Paper elevation={2} sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          Your shopping list is empty. Add some items to get started!
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper elevation={2} sx={{ p: 2 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {items.map((item) => (
          <ShoppingListItem
            key={item._id}
            item={item}
            onToggleBought={handleToggleBought}
            onDelete={handleDelete}
          />
        ))}
      </Box>
    </Paper>
  );
};

export default ShoppingList;

