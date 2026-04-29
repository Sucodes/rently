import { yupResolver } from '@hookform/resolvers/yup';
import { Box, Paper, Stack, Typography } from '@mui/material';
import { Button } from '../../components/button';
import { toast } from 'react-toastify';
import { useAppDispatch } from '../../services/hooks';
import { login } from '../../services/slices/authSlice';
import { useLoginUserMutation } from '../../services/api/baseApi';
import { Link, useNavigate } from 'react-router';
import { FormInput, FormPassword } from '../../components/form';
import { useForm, type Resolver, type SubmitHandler } from 'react-hook-form';
import { loginAuthValidator } from './validator/authFormValidator';
import rently from '../../assets/rently.png';

type FormValues = {
  email: string;
  password: string;
};

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [loginUser] = useLoginUserMutation();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, isDirty, isValid }
  } = useForm<FormValues>({
    mode: 'onTouched',
    defaultValues: {
      email: '',
      password: ''
    },
    resolver: yupResolver(loginAuthValidator) as unknown as Resolver<FormValues>
  });

  const onSubmit: SubmitHandler<FormValues> = async data => {
    try {
      const res = await loginUser({
        email: data.email,
        password: data.password
      }).unwrap();

      dispatch(
        login({
          user: res.user,
          access_token: res.access_token
        })
      );

      toast.success('Login successful');
      navigate('/');
    } catch (error: any) {
      console.error(error);
      toast.error(error?.data?.error);
    }
  };

  return (
    <Stack
      direction="row"
      sx={{
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem 2rem 6rem 2rem'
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
          <Box sx={{ textAlign: 'center', mb: '1.5rem' }}>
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
              variant="body1"
              sx={{
                color: ' #98A2B3'
              }}
            >
              Enter your credentials to access your account
            </Typography>
          </Box>

          <form noValidate>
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

            <Button
              variant="contained"
              disabled={!isDirty || !isValid || isSubmitting}
              text="Log In"
              onClick={handleSubmit(onSubmit)}
              styleOverrides={{
                padding: '0.75rem 1rem',
                width: '100%'
              }}
              loadingIcon={isSubmitting}
            />

            <Box sx={{ textAlign: 'center', mt: 2 }}>
              <Typography
                variant="body1"
                sx={{
                  color: ' #98A2B3'
                }}
              >
                Don&apos;t have an account yet?{' '}
              </Typography>
              <Link to="/register">
                <Typography
                  variant="body1"
                >
                  Sign up
                </Typography>
              </Link>
            </Box>
          </form>
        </Paper>
      </Box>
    </Stack>
  );
};

export default Login;
