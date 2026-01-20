import { useState } from 'react';
import { Checkbox, Typography, IconButton, Paper } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { ShoppingItem } from '../types/shoppingItem';

interface ShoppingListItemProps {
  item: ShoppingItem;
  onToggleBought: (id: string, currentBought: boolean) => void;
  onDelete: (id: string) => void;
}

const ShoppingListItem = ({ item, onToggleBought, onDelete }: ShoppingListItemProps) => {
  const [elevation, setElevation] = useState(1);

  const handleToggle = () => {
    onToggleBought(item._id, item.bought);
  };

  const handleDelete = () => {
    onDelete(item._id);
  };

  return (
    <Paper
      elevation={elevation}
      onMouseEnter={() => setElevation(3)}
      onMouseLeave={() => setElevation(1)}
      sx={{
        p: 2,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        transition: 'all 0.3s ease',
        opacity: item.bought ? 0.7 : 1,
      }}
    >
      <Checkbox
        checked={item.bought}
        onChange={handleToggle}
        color="primary"
        sx={{ '& .MuiSvgIcon-root': { fontSize: 28 } }}
      />
      <Typography
        variant="body1"
        sx={{
          flexGrow: 1,
          textDecoration: item.bought ? 'line-through' : 'none',
          color: item.bought ? 'text.secondary' : 'text.primary',
          transition: 'all 0.3s ease',
        }}
      >
        {item.name}
      </Typography>
      <IconButton
        onClick={handleDelete}
        color="error"
        aria-label="delete"
        sx={{
          transition: 'transform 0.2s ease',
          '&:hover': {
            transform: 'scale(1.1)',
          },
        }}
      >
        <DeleteIcon />
      </IconButton>
    </Paper>
  );
};

export default ShoppingListItem;

