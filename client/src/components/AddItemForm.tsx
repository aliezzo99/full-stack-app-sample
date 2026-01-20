import { useState } from 'react';
import { Box, TextField, Button, Paper } from '@mui/material';
import { useAppDispatch } from '../hooks/redux';
import { createItem } from '../store/slices/itemsSlice';
import { useNotification } from './NotificationProvider';

const AddItemForm = () => {
  const [name, setName] = useState('');
  const dispatch = useAppDispatch();
  const { showSuccess, showError } = useNotification();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      showError('Please enter a product name');
      return;
    }

    try {
      await dispatch(createItem({ name: name.trim() })).unwrap();
      setName('');
      showSuccess('Item added successfully');
    } catch (error) {
      showError('Failed to add item');
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2 }}>
        <TextField
          fullWidth
          label="Product name"
          variant="outlined"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Butter"
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          sx={{ minWidth: 120 }}
        >
          Add Item
        </Button>
      </Box>
    </Paper>
  );
};

export default AddItemForm;

