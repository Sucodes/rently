import { Box, Card, CardContent, CardMedia, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router';
import { toast } from 'react-toastify';
import {
  useCreateBookingMutation,
  useGetPropertyQuery
} from '../../services/api/baseApi';
import { Button } from '../../components/button';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: property, isLoading } = useGetPropertyQuery(Number(id));
  const [createBooking, { isLoading: bookingLoading }] =
    useCreateBookingMutation();

  const handleBook = async () => {
    try {
      await createBooking({ property_id: Number(id) }).unwrap();

      toast.success('Booking created successfully');
      navigate('/bookings');
    } catch (error: any) {
      toast.error(error?.data?.error || 'Booking failed');
    }
  };

  if (isLoading) return <Typography>Loading property...</Typography>;
  if (!property) return <Typography>Property not found</Typography>;

  return (
    <Box
      sx={{
        width: '100%'
      }}
    >
      <Card
        elevation={0}
        sx={{
          border: '1px solid #ccc',
          borderRadius: '.75rem'
        }}
      >
        <CardMedia component="img" height="360" image={property.image} />

        <CardContent
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 2,
            height: 'calc(100% - 360px)'
          }}
        >
          <Typography variant="h4">{property.title}</Typography>
          <Typography>
            {property.address}, {property.location}, {property.county}
          </Typography>
          <Typography>{property.description}</Typography>
          <Typography>€{property.price}</Typography>
          <Typography>
            Status: {property.booked ? 'Booked' : 'Available'}
          </Typography>

          <Button
            variant="contained"
            disabled={property.booked || bookingLoading}
            onClick={() => handleBook()}
            styleOverrides={{ mt: 3, width: 'fit-content' }}
            text={property.booked ? 'Already Booked' : 'Book Property'}
          />
        </CardContent>
      </Card>
    </Box>
  );
};

export default PropertyDetails;
