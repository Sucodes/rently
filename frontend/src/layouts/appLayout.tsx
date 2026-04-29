import { Box, Grid } from '@mui/material';
import { Outlet } from 'react-router';
import ProtectedRoute from '../routes/protectedRoute';
import NavBar from '../components/nav/navbar';

const AppLayout = () => {
  return (
    <Grid
      container
      sx={{ height: '100vh', overflow: 'hidden', backgroundColor: '#F7F7F7' }}
    >
      <Grid
        sx={{
          width: '100%',
          position: 'relative',
          maxHeight: '100%',
          overflowY: 'scroll'
        }}
      >
        <Box
          sx={{
            position: 'sticky',
            top: 0,
            zIndex: 2
          }}
        >
          <NavBar />
        </Box>
        <Box
          sx={{
            padding: {
              xs: 2,
              sm: 4,
              md: 6
            },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%'
          }}
        >
          <ProtectedRoute>
            <Outlet />
          </ProtectedRoute>
        </Box>
      </Grid>
    </Grid>
  );
};

export default AppLayout;
