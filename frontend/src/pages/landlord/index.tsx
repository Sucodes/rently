import { Box, Grid, Typography } from '@mui/material';
import { useGetPropertiesQuery } from '../../services/api/baseApi';
import PropertyCard from '../../components/cards/propertyCard';

const LandlordPage = () => {
  const { data: properties = [], isLoading } =
    useGetPropertiesQuery('my_listings=true');

  if (isLoading) return <Typography>Loading your properties...</Typography>;

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          See all your properties
        </Typography>
      </Box>

      <Grid
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
        container
        spacing={3}
      >
        {properties.map(property => (
          <Grid
            sx={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between'
            }}
            key={property.property_id}
          >
            <PropertyCard {...property} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default LandlordPage;
