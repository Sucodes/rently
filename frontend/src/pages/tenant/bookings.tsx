import { Box, Card, CardContent, Typography } from '@mui/material';
import { useGetBookingsQuery } from '../../services/api/baseApi';
import { useNavigate } from 'react-router';
import { Button } from '../../components/button';

const Bookings = () => {
  const navigate = useNavigate();
  const { data: bookings = [], isLoading } = useGetBookingsQuery();

  if (isLoading) return <Typography>Loading bookings...</Typography>;

  return (
    <Box sx={{
      width: '100%'
    }}>
      <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
        My Bookings
      </Typography>

      {bookings.map(booking => (
        <Card
          elevation={0}
          key={booking.booking_id}
          sx={{ margin: '3rem 0rem', border: '1px solid #ccc', borderRadius: '.75rem' }}
        >
          <CardContent
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 1
            }}
          >
            <Typography>Booking ID: {booking.booking_id}</Typography>
            <Typography>Property ID: {booking.property_id}</Typography>
            <Typography>Status: {booking.status}</Typography>

            {booking.status !== 'confirmed' && (
              <Button
                variant="contained"
                onClick={() => navigate(`/payments/${booking.booking_id}`)}
                text="Pay Deposit"
                styleOverrides={{ width: 'fit-content' }}
              />
            )}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default Bookings;
