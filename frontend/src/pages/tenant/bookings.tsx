import { Box, Card, CardContent, Typography } from '@mui/material';
import { useGetBookingsQuery } from '../../services/api/baseApi';
import { useNavigate } from 'react-router';
import { Button } from '../../components/button';

const Bookings = () => {
  const navigate = useNavigate();
  const { data: bookings = [], isLoading } = useGetBookingsQuery();

  if (isLoading) return <Typography>Loading bookings...</Typography>;

  return (
    <Box>
      <Typography variant="h4">My Bookings</Typography>

      {bookings.map(booking => (
        <Card key={booking.booking_id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography>Booking ID: {booking.booking_id}</Typography>
            <Typography>Property ID: {booking.property_id}</Typography>
            <Typography>Status: {booking.status}</Typography>

            {booking.status !== 'confirmed' && (
              <Button
                variant="contained"
                onClick={() => navigate(`/payments/${booking.booking_id}`)}
                text="Pay Deposit"
              />
            )}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default Bookings;
