import { Box, Paper, Typography } from '@mui/material';
import { Button } from '../../components/button';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router';
import { FormInput } from '../../components/form';
import { useForm, type SubmitHandler } from 'react-hook-form';
import {
  useGetPropertyQuery,
  useUpdatePropertyMutation
} from '../../services/api/baseApi';

type FormValues = {
  price: string;
  image: string;
};

const EditProperty = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data: property, isLoading } = useGetPropertyQuery(Number(id));
  const [updateProperty, { isLoading: isUpdating }] =
    useUpdatePropertyMutation();

  const {
    handleSubmit,
    control,
    formState: { isDirty, isValid }
  } = useForm<FormValues>({
    mode: 'onTouched',
    defaultValues: {
      price: property ? String(property.price) : '',
      image: property ? property.image : ''
    }
  });

  const onSubmit: SubmitHandler<FormValues> = async data => {
    try {
      await updateProperty({
        property_id: Number(id),
        data: {
          price: Number(data.price),
          image: data.image,
          availability: true,
          booked: false,
          verification_status: 'verified'
        }
      }).unwrap();

      toast.success('Property updated successfully');
      navigate('/');
    } catch (error: any) {
      console.error(error);
      toast.error(error?.data?.error || 'Failed to update property');
    }
  };

  if (isLoading) {
    return <Typography>Loading property...</Typography>;
  }

  if (!property) {
    return <Typography>Property not found</Typography>;
  }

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
          borderRadius: '.75rem'
        }}
      >
        <Box sx={{ mb: '1rem' }}>
          <Typography variant="h5">Edit Property</Typography>
          <Typography>
            Update the price, image, availability and booking status for this
            listing.
          </Typography>
        </Box>

        <Box sx={{ mb: '1rem' }}>
          <form noValidate>
            <FormInput<FormValues>
              control={control}
              label="PRICE"
              name="price"
            />

            <FormInput<FormValues>
              control={control}
              label="IMAGE URL"
              name="image"
            />

            <Button
              variant="contained"
              text="Update Property"
              styleOverrides={{
                padding: '0.75rem 1rem',
                width: '100%'
              }}
              disabled={!isDirty || !isValid}
              loadingIcon={isUpdating}
              onClick={handleSubmit(onSubmit)}
            />
          </form>
        </Box>

        <Box>
          <Typography variant="subtitle2">
            Only internal listings created by your landlord account can be
            edited. Fáilte Ireland listings are protected from modification.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default EditProperty;
