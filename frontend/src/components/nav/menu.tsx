import {
  Avatar,
  Divider,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  MenuList,
  Typography
} from '@mui/material';
import { Add, Logout, ShoppingCart } from '@mui/icons-material';
import type { User } from '../../services/types/types';
import { useNavigate } from 'react-router';

interface MenuProps {
  name: string;
  email: string;
  role: User['role'];
  anchorEl: HTMLElement | null;
  setAnchorEl: React.Dispatch<React.SetStateAction<HTMLElement | null>>;
  handleLogout: () => void;
}

const NavMenu = ({
  name,
  email,
  role,
  anchorEl,
  setAnchorEl,
  handleLogout
}: MenuProps) => {
  const navigate = useNavigate();
  const open = Boolean(anchorEl);

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Menu
      id="basic-menu"
      anchorEl={anchorEl}
      open={open}
      onClose={handleClose}
      sx={{
        padding: '2.5rem 1.5rem',
        borderRadius: '.75rem'
      }}
      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
    >
      <MenuList>
        {role === 'tenant' && (
          <MenuItem
            onClick={() => {
              handleClose();
              navigate('/bookings');
            }}
          >
            <ListItemIcon>
              <ShoppingCart fontSize="small" />
            </ListItemIcon>
            <ListItemText>My Bookings</ListItemText>
          </MenuItem>
        )}
        {role === 'landlord' && (
          <MenuItem
            onClick={() => {
              handleClose();
              navigate('/add-property');
            }}
          >
            <ListItemIcon>
              <Add fontSize="small" />
            </ListItemIcon>
            <ListItemText>Add New Listing</ListItemText>
          </MenuItem>
        )}
        <MenuItem
          onClick={() => {
            handleClose();
            handleLogout();
          }}
        >
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          <ListItemText>Logout</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem>
          <ListItemIcon>
            <Avatar sx={{ width: '1.5rem', height: '1.5rem' }} />
          </ListItemIcon>
          <ListItemText
            sx={{
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <Typography variant="subtitle2">
              {name}
            </Typography>
            <Typography variant="subtitle2" sx={{ color: '#667085' }}>
              {email}
            </Typography>
          </ListItemText>
        </MenuItem>
      </MenuList>
    </Menu>
  );
};

export default NavMenu;
