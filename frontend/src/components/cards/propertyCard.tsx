import { Box, Card, CardContent, CardMedia, Typography } from '@mui/material';
import { useNavigate } from 'react-router';
import { Button } from '../button';
import house from '../../assets/house.png';
import type { Property } from '../../services/types/types';
import { useAppSelector } from '../../services/hooks';
import { toast } from 'react-toastify';
import { useDeletePropertyMutation } from '../../services/api/baseApi';
import { Verified } from '@mui/icons-material';

const PropertyCard = (property: Property) => {
  const user = useAppSelector(state => state.auth.user);
  const navigate = useNavigate();

  const [deleteProperty] = useDeletePropertyMutation();

  const handleDelete = async (propertyId: number) => {
    try {
      await deleteProperty(propertyId).unwrap();
      toast.success('Property deleted');
    } catch (error: any) {
      toast.error(error?.data?.error || 'Delete failed');
    }
  };

  return (
    <Card
      elevation={0}
      sx={{
        width: 250,
        height: 400,
        border: '1px solid #ccc',
        borderRadius: '.75rem'
      }}
    >
      <CardMedia
        component="img"
        height="180"
        width="150"
        image={property.image || house}
      />

      <CardContent
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 2,
          height: 'calc(100% - 180px)'
        }}
      >
        <Typography variant="subtitle1" sx={{
          fontWeight: 'bold',
        }}>{property.title}</Typography>
        <Typography variant="body2">
          {property.county}, {property.location}
        </Typography>
        <Typography variant="body2">€{property.price}</Typography>
        {user && user.role === 'tenant' ? (
          <Typography variant="body2" sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5
          }}>
            {property.verification_status}{' '}
            {property.verification_status === 'verified' && (
              <Verified color="success" />
            )}
          </Typography>
        ) : (
          <Typography variant="body2">
            {property.availability ? 'Available' : 'Unavailable'}
          </Typography>
        )}

        {user && user.role === 'tenant' ? (
          <Button
            variant="contained"
            styleOverrides={{ mt: 2 }}
            onClick={() => navigate(`/properties/${property.property_id}`)}
            text="View Details"
          />
        ) : property.booked ? null : (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: 1
            }}
          >
            <Button
              variant="outlined"
              onClick={() => navigate(`/edit-property/${property.property_id}`)}
              text="Edit"
            />

            <Button
              variant="contained"
              onClick={() => handleDelete(property.property_id)}
              text="Delete"
            />
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default PropertyCard;
