import { Box, Grid, Typography } from '@mui/material';
import { useGetPropertiesQuery } from '../../services/api/baseApi';
import PropertyCard from '../../components/cards/propertyCard';
import { Button } from '../../components/button';
import { useForm } from 'react-hook-form';
import { FormInput, FormSelect } from '../../components/form';

type FormValues = {
  county: string;
  maxPrice: string;
  minPrice: string;
  source: string;
};

const countyOptions = [
  { title: 'All', value: 'all' },
  { title: 'Dublin', value: 'dublin' },
  { title: 'Mayo', value: 'mayo' },
  { title: 'Cork', value: 'cork' },
  { title: 'Galway', value: 'galway' }
];

const sourceOptions = [
  { title: 'Internal', value: 'internal' },
  { title: 'Fáilte Ireland', value: 'fáilte-ireland' }
];

const TenantPage = () => {
  const { control, getValues, reset } = useForm<FormValues>({
    mode: 'onTouched',
    defaultValues: {
      county: '',
      maxPrice: '',
      minPrice: '',
      source: ''
    }
  });

  const query = new URLSearchParams();

  if (getValues('county')) query.append('county', getValues('county'));
  if (getValues('maxPrice'))
    query.append('maximum_price', getValues('maxPrice'));
  if (getValues('minPrice'))
    query.append('minimum_price', getValues('minPrice'));
  if (getValues('source')) query.append('source', getValues('source'));

  const { data: properties = [], isLoading } = useGetPropertiesQuery(
    query.toString()
  );

  const handleReset = () => {
    reset({
      county: '',
      maxPrice: '',
      minPrice: '',
      source: ''
    });
  };

  if (isLoading) return <Typography>Loading properties...</Typography>;

  return (
    <Box sx={{ width: '100%'}}>
      <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
        Find Accommodation
      </Typography>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          m: '2rem 0rem',
          flexDirection: { xs: 'column', md: 'row' }
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: { xs: 1, md: 2 },
            width: {
              md: 'fit-content',
              xs: '100%'
            }
          }}
        >
          <FormSelect<FormValues>
            control={control}
            name="county"
            label="County"
            options={countyOptions}
          />

          <FormInput<FormValues>
            control={control}
            label="Maximum Price"
            type="number"
            name="maxPrice"
          />

          <FormInput<FormValues>
            control={control}
            label="Minimum Price"
            type="number"
            name="minPrice"
          />

          <FormSelect<FormValues>
            control={control}
            name="source"
            label="Source"
            options={sourceOptions}
          />
        </Box>

        <Button
          variant="outlined"
          onClick={handleReset}
          text="Reset"
          styleOverrides={{
            height: '2.5rem',
            width: {
              md: 'fit-content',
              xs: '100%'
            }
          }}
        />
      </Box>

      <Grid
        sx={{
          display: 'flex',
          flexDirection: {xs: 'column', md: 'row'},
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
              justifyContent: 'space-between',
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

export default TenantPage;
