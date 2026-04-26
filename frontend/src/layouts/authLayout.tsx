import waves from '../assets/house.png';
import { Grid, Box } from '@mui/material';
import { Outlet } from 'react-router';

const AuthLayout = () => {
  return (
    <Grid
      container
      sx={{
        height: '100vh'
      }}
    >
      <Box
        sx={{
          width: '50%',
          backgroundImage: `url(${waves})`,
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      <Box
        sx={{
          width: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          backgroundColor: '#F7F7F7'
        }}
      >
        <Outlet />
      </Box>
    </Grid>
  );
};

export default AuthLayout;
