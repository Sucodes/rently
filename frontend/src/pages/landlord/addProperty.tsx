import { yupResolver } from '@hookform/resolvers/yup';
import { Box, Paper, Typography } from '@mui/material';
import { Button } from '../../components/button';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import { FormInput } from '../../components/form';
import { useForm, type Resolver, type SubmitHandler } from 'react-hook-form';
import { useAddPropertyMutation } from '../../services/api/baseApi';
import { createPropertyValidator } from './validator/createPropertyValidator';

type FormValues = {
  title: string;
  description: string;
  location: string;
  county: string;
  address: string;
  postcode: string;
  price: string;
  property_type: string;
  image: string;
};

const AddProperty = () => {
  const navigate = useNavigate();

  const {
    handleSubmit,
    control,
    formState: { isDirty, isValid }
  } = useForm<FormValues>({
    mode: 'onTouched',
    defaultValues: {
      title: '',
      description: '',
      location: '',
      county: '',
      address: '',
      postcode: '',
      price: '',
      property_type: '',
      image: ''
    },
    resolver: yupResolver(
      createPropertyValidator
    ) as unknown as Resolver<FormValues>
  });

  const [addProperty, { isLoading, isSuccess }] = useAddPropertyMutation();

  const onSubmit: SubmitHandler<FormValues> = async data => {
    try {
      await addProperty({
        title: data.title,
        description: data.description,
        location: data.location,
        county: data.county,
        address: data.address,
        postcode: data.postcode,
        price: Number(data.price),
        property_type: data.property_type,
        image: data.image
      }).unwrap();

      toast.success('Property listing created successfully');
      navigate('/');
    } catch (error: any) {
      console.error(error);
      toast.error(error?.data?.error);
    }
  };

  return (
    <Box
      sx={{
        width: '34rem',
        margin: {
          md: '0 auto'
        }
      }}
    >
      <Paper
        elevation={1}
        sx={{
          width: '100%',
          maxWidth: '32rem',
          padding: '1rem 1.5rem',
          borderRadius: '.75rem',
          overflow: 'hidden'
        }}
      >
        <Box sx={{ mb: '1rem' }}>
          <Typography variant="h5">Create New Listing</Typography>
          <Typography>
            Add your property details so tenants can find and book your
            accommodation.
          </Typography>
        </Box>

        <Box
          sx={{
            mb: '1rem',
            overflowY: 'scroll',
            maxHeight: '50vh'
          }}
        >
          <form noValidate>
            <FormInput<FormValues>
              control={control}
              label="PROPERTY TITLE"
              name="title"
            />

            <FormInput<FormValues>
              control={control}
              label="DESCRIPTION"
              name="description"
            />

            <FormInput<FormValues>
              control={control}
              label="LOCATION"
              name="location"
            />

            <FormInput<FormValues>
              control={control}
              label="COUNTY"
              name="county"
            />

            <FormInput<FormValues>
              control={control}
              label="ADDRESS"
              name="address"
            />

            <FormInput<FormValues>
              control={control}
              label="POSTCODE"
              name="postcode"
            />

            <FormInput<FormValues>
              control={control}
              label="PRICE"
              name="price"
            />

            <FormInput<FormValues>
              control={control}
              label="PROPERTY TYPE"
              name="property_type"
            />

            <FormInput<FormValues>
              control={control}
              label="IMAGE URL"
              name="image"
            />
          </form>
        </Box>

        <Box sx={{ gap: 2, display: 'flex', flexDirection: 'column' }}>
          <Button
            variant="contained"
            text={isSuccess ? 'Created' : 'Create Listing'}
            styleOverrides={{
              padding: '0.75rem 1rem',
              width: '100%'
            }}
            disabled={!isDirty || !isValid}
            loadingIcon={isLoading}
            onClick={handleSubmit(onSubmit)}
          />
          <Typography variant="subtitle2">
            Listings created here will be marked as internal Rently listings and
            attached to your landlord account.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default AddProperty;
