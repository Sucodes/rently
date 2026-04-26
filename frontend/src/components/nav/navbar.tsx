import {
  Stack,
  Toolbar,
  Avatar,
  Typography,
  Box,
  Tooltip,
  IconButton
} from '@mui/material';
import house from '../../assets/house.png';
import { useAppDispatch, useAppSelector } from '../../services/hooks';
import { useLogoutUserMutation } from '../../services/api/baseApi';
import { logout } from '../../services/slices/authSlice';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import Breadcrumb from './breadcrumb';
import { ShoppingCart, Logout, Payments, Add } from '@mui/icons-material';

const NavBar = () => {
  const user = useAppSelector(state => state.auth.user);
  const [logoutUser] = useLogoutUserMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap();

      dispatch(logout());
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      console.error(error);
      dispatch(logout());
      navigate('/login');
    }
  };

  return (
    <Toolbar
      sx={{
        width: 'inherit',
        display: 'flex',
        justifyContent: 'space-between',
        height: '3rem',
        background: '#07254A',
        borderBottom: '.063rem solid #07254A',
        padding: {
          md: '.75rem 1.75rem',
          lg: '1rem 2rem',
          xl: '1rem 3rem'
        }
      }}
    >
      <Stack
        sx={{
          gap: '.5rem',
          flexDirection: 'row',
          alignItems: 'center'
        }}
      >
        <Avatar src={house} sx={{ width: '2rem', height: '2rem' }} />
        <Typography variant="h4" sx={{ color: '#fff' }}>
          Rently
        </Typography>
      </Stack>

      <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
        <Breadcrumb />
      </Box>

      <Stack
        sx={{
          gap: '1rem',
          flexDirection: 'row',
          alignItems: 'center'
        }}
      >
        {user && user.role === 'tenant' ? (
          <Stack
            sx={{
              gap: '.5rem',
              flexDirection: 'row',
              alignItems: 'center'
            }}
          >
            <Tooltip title="My bookings">
              <IconButton onClick={() => navigate('/bookings')}>
                <ShoppingCart
                  sx={{
                    color: '#fff',
                    backgroundColor: '#667085',
                    padding: '0.25rem 0.5rem',
                    width: '2rem',
                    height: '2rem',
                    borderRadius: '50%'
                  }}
                />
              </IconButton>
            </Tooltip>
          </Stack>
        ) : (
          <Stack
            sx={{
              gap: '.5rem',
              flexDirection: 'row',
              alignItems: 'center'
            }}
          >
            <Tooltip title="Add New Listing">
              <IconButton onClick={() => navigate('/add-property')}>
                <Add
                  sx={{
                    color: '#fff',
                    backgroundColor: '#667085',
                    padding: '0.25rem 0.5rem',
                    width: '2rem',
                    height: '2rem',
                    borderRadius: '50%'
                  }}
                />
              </IconButton>
            </Tooltip>
          </Stack>
        )}

        <Stack
          sx={{
            gap: '.5rem',
            flexDirection: 'row',
            alignItems: 'center'
          }}
        >
          <Avatar sx={{ width: '2rem', height: '2rem' }} />
          <Stack direction="column" sx={{ marginLeft: '0.5rem' }}>
            <Typography variant="subtitle2" sx={{ color: '#fff' }}>
              {user?.name}
            </Typography>
            <Typography variant="subtitle2" sx={{ color: '#667085' }}>
              {user?.email}
            </Typography>
          </Stack>
        </Stack>
        <Tooltip title="Logout">
          <IconButton onClick={() => handleLogout()}>
            <Logout
              sx={{
                color: '#fff',
                backgroundColor: '#667085',
                padding: '0.25rem 0.5rem',
                width: '2rem',
                height: '2rem',
                borderRadius: '50%'
              }}
            />
          </IconButton>
        </Tooltip>
      </Stack>
    </Toolbar>
  );
};

export default NavBar;
