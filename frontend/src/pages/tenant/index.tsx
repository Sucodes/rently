import { useState } from 'react';
import { Box, Grid, MenuItem, TextField, Typography } from '@mui/material';
import { useGetPropertiesQuery } from '../../services/api/baseApi';
import PropertyCard from '../../components/cards/propertyCard';
import { Button } from '../../components/button';

const TenantPage = () => {
  const [county, setCounty] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [source, setSource] = useState('');

  const query = new URLSearchParams();

  if (county) query.append('county', county);
  if (maxPrice) query.append('maximum_price', maxPrice);
  if (minPrice) query.append('minimum_price', minPrice);
  if (source) query.append('source', source);

  const { data: properties = [], isLoading } = useGetPropertiesQuery(
    query.toString()
  );

  if (county) query.append('county', county);
  if (maxPrice) query.append('maximum_price', maxPrice);
  if (minPrice) query.append('minimum_price', minPrice);
  if (source) query.append('source', source);

  const handleReset = () => {
    setCounty('');
    setMaxPrice('');
    setMinPrice('');
    setSource('');
  };

  if (isLoading) return <Typography>Loading properties...</Typography>;

  return (
    <Box>
      <Typography variant="h5">Find Accommodation</Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Box>
          <TextField
            select
            label="County"
            value={county}
            onChange={e => setCounty(e.target.value)}
            sx={{ width: 200 }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Dublin">Dublin</MenuItem>
            <MenuItem value="Mayo">Mayo</MenuItem>
            <MenuItem value="Cork">Cork</MenuItem>
            <MenuItem value="Galway">Galway</MenuItem>
          </TextField>

          <TextField
            label="Maximum Price"
            type="number"
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
          />

          <TextField
            label="Minimum Price"
            type="number"
            value={minPrice}
            onChange={e => setMinPrice(e.target.value)}
          />

          <TextField
            select
            label="Source"
            value={source}
            onChange={e => setSource(e.target.value)}
            sx={{ width: 200 }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="internal">Internal</MenuItem>
            <MenuItem value="Fáilte Ireland">Fáilte Ireland</MenuItem>
          </TextField>
        </Box>

        <Button
          variant="outlined"
          onClick={handleReset}
          text="Reset"
          styleOverrides={{
            padding: '0rem 1.5rem'
          }}
        />
      </Box>

      <Grid
        sx={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between'
        }}
        container
        spacing={3}
      >
        {properties.map(property => (
          <Grid key={property.property_id}>
            <PropertyCard {...property} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default TenantPage;
