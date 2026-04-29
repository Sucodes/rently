import { yupResolver } from '@hookform/resolvers/yup';
import { Button } from '../../components/button';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import { FormInput, FormPassword, FormRadio } from '../../components/form';
import { useForm, type Resolver, type SubmitHandler } from 'react-hook-form';
import { useRegisterUserMutation } from '../../services/api/baseApi';
import { registerAuthValidator } from './validator/authFormValidator';
import { Box, Paper, Typography } from '@mui/material';
import rently from '../../assets/rently.png';

type FormValues = {
  name: string;
  password: string;
  email: string;
  role: 'tenant' | 'landlord';
};

const Register = () => {
  const navigate = useNavigate();
  const [registerUser, { isLoading, isSuccess }] = useRegisterUserMutation();

  const {
    handleSubmit,
    control,
    formState: { isDirty, isValid }
  } = useForm<FormValues>({
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      role: 'tenant'
    },
    resolver: yupResolver(
      registerAuthValidator
    ) as unknown as Resolver<FormValues>
  });

  const onSubmit: SubmitHandler<FormValues> = async data => {
    try {
      await registerUser({
        password: data.password,
        role: data.role,
        email: data.email,
        name: data?.name
      }).unwrap();

      toast.success('Registration successful');
      navigate('/login');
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
        },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: {
          xs: 0,
          md: '2rem 2rem 2rem 2rem'
        }
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: '32rem',
          padding: '2.5rem 1.5rem',
          borderRadius: '.75rem'
        }}
      >
        <Box sx={{ mb: '1.5rem' }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Welcome Back to
            </Typography>
            <Box
              component="img"
              src={rently}
              alt="Rently"
              sx={{
                width: '5rem',
                margin: '0 auto'
              }}
            />
          </Box>
          <Typography
            sx={{
              color: ' #98A2B3'
            }}
            variant="body1"
          >
            Your Platform to Effortless Rental Management.
          </Typography>
        </Box>

        <Box sx={{ mb: '1rem' }}>
          <form noValidate>
            <FormInput<FormValues> control={control} label="NAME" name="name" />

            <FormInput<FormValues>
              control={control}
              label="EMAIL"
              name="email"
            />

            <FormPassword<FormValues>
              control={control}
              label="PASSWORD"
              name="password"
            />

            <FormRadio<FormValues>
              control={control}
              name="role"
              label="ROLE"
              radioData={[
                { value: 'tenant', heading: 'Sign up as a Tenant' },
                { value: 'landlord', heading: 'Sign up as a Landlord' }
              ]}
            />

            <Button
              variant="contained"
              text={isSuccess ? 'Login' : 'Sign up'}
              styleOverrides={{
                padding: '0.75rem 1rem',
                width: '100%'
              }}
              disabled={!isDirty || !isValid}
              loadingIcon={isLoading}
              onClick={handleSubmit(onSubmit)}
            />
          </form>
        </Box>

        <Box>
          <Typography component="span">
            By clicking sign up, I agree to Rently{' '}
          </Typography>{' '}
          <Typography component="span" sx={{ color: '#3E7DF8' }}>
            Terms of use{' '}
          </Typography>
          <Typography component="span"> & </Typography>{' '}
          <Typography component="span" sx={{ color: '#3E7DF8' }}>
            Privacy Policy{' '}
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default Register;
