import { useEffect } from 'react';
import { Container, Typography, Box } from '@mui/material';
import { useAppDispatch } from './hooks/redux';
import { fetchItems } from './store/slices/itemsSlice';
import ShoppingList from './components/ShoppingList';
import AddItemForm from './components/AddItemForm';
import NotificationProvider from './components/NotificationProvider';

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchItems());
  }, [dispatch]);

  return (
    <NotificationProvider>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="h3" component="h1" gutterBottom>
            Shopping List
          </Typography>
        </Box>
        <AddItemForm />
        <ShoppingList />
      </Container>
    </NotificationProvider>
  );
}

export default App;

