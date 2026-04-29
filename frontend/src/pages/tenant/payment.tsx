import { useEffect, useState } from 'react';
import { Box, Button, Paper, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe
} from '@stripe/react-stripe-js';
import { toast } from 'react-toastify';
import {
  useConfirmPaymentMutation,
  useCreatePaymentIntentMutation
} from '../../services/api/baseApi';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = ({
  bookingId,
  paymentIntentId
}: {
  bookingId: number;
  paymentIntentId: string;
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [confirmPayment] = useConfirmPaymentMutation();
  const [loading, setLoading] = useState(false);

  const handlePay = async () => {
    if (!stripe || !elements) return;

    setLoading(true);

    const result = await stripe.confirmPayment({
      elements,
      redirect: 'if_required'
    });

    if (result.error) {
      toast.error(result.error.message || 'Payment failed');
      setLoading(false);
      return;
    }

    try {
      await confirmPayment({
        booking_id: bookingId,
        payment_intent_id: paymentIntentId
      }).unwrap();

      toast.success('Payment successful');
      navigate('/bookings');
    } catch (error: any) {
      toast.error(error?.data?.error || 'Payment confirmation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <PaymentElement />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        disabled={!stripe || loading}
        onClick={handlePay}
      >
        {loading ? 'Processing...' : 'Pay Now'}
      </Button>
    </Box>
  );
};

const Payment = () => {
  const { bookingId } = useParams();

  const parsedBookingId = Number(bookingId);

  const [clientSecret, setClientSecret] = useState('');
  const [paymentIntentId, setPaymentIntentId] = useState('');
  const [amount, setAmount] = useState<number | null>(null);

  const [createPaymentIntent, { isLoading }] = useCreatePaymentIntentMutation();

  useEffect(() => {
    const createIntent = async () => {
      try {
        const res = await createPaymentIntent({
          booking_id: parsedBookingId
        }).unwrap();

        setClientSecret(res.client_secret);
        setPaymentIntentId(res.payment_intent_id);
        setAmount(res.amount);
      } catch (error: any) {
        toast.error(error?.data?.error || 'Could not start payment');
      }
    };

    if (parsedBookingId) {
      createIntent();
    }
  }, [parsedBookingId, createPaymentIntent]);

  if (isLoading || !clientSecret) {
    return <Typography>Preparing payment...</Typography>;
  }

  return (
    <Box
      sx={{
        maxWidth: '32rem',
        margin: '0 auto',
        pt: '5rem'
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: '32rem',
          padding: 4,
          borderRadius: '.75rem'
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          Complete Payment
        </Typography>

        <Typography
          variant="body2"
          sx={{
            mb: 2,
            color: ' #98A2B3'
          }}
        >
          Amount: €{amount}
        </Typography>

        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <CheckoutForm
            bookingId={parsedBookingId}
            paymentIntentId={paymentIntentId}
          />
        </Elements>
      </Paper>
    </Box>
  );
};

export default Payment;
