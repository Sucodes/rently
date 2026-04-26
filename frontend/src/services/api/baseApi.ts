import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RootState } from '../store';
import type { Property, Booking, Payment, User } from '../types/types';

interface LoginResponse {
  message: string;
  access_token: string;
  user: User;
}

export const api = createApi({
  reducerPath: 'api',

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_REACT_APP_API_BASE_URL}/api`,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.access_token;
      console.log('Attaching token to request:', token);
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    }
  }),

  tagTypes: ['Properties', 'Bookings', 'Payments'],

  endpoints: builder => ({
    loginUser: builder.mutation<
      LoginResponse,
      { email: string; password: string }
    >({
      query: loginData => ({
        url: '/login',
        method: 'POST',
        body: loginData
      })
    }),
    registerUser: builder.mutation({
      query: body => ({
        url: '/register',
        method: 'post',
        body
      })
    }),
    logoutUser: builder.mutation<{ message: string }, void>({
      query: () => ({
        url: '/logout',
        method: 'POST'
      })
    }),
    getProperties: builder.query<Property[], unknown>({
      query: queryString =>
        queryString ? `/properties?${queryString}` : '/properties',
      providesTags: ['Properties']
    }),
    getProperty: builder.query<Property, number>({
      query: propertyId => `/properties/${propertyId}`,
      providesTags: ['Properties']
    }),
    addProperty: builder.mutation<Property, Partial<Property>>({
      query: propertyData => ({
        url: '/properties',
        method: 'POST',
        body: propertyData
      }),
      invalidatesTags: ['Properties']
    }),
    updateProperty: builder.mutation<
      Property,
      { property_id: number; data: Partial<Property> }
    >({
      query: ({ property_id, data }) => ({
        url: `/properties/${property_id}`,
        method: 'PUT',
        body: data
      }),
      invalidatesTags: ['Properties']
    }),
    deleteProperty: builder.mutation<{ message: string }, number>({
      query: property_id => ({
        url: `/properties/${property_id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Properties']
    }),
    createBooking: builder.mutation<Booking, { property_id: number }>({
      query: bookingData => ({
        url: '/bookings',
        method: 'POST',
        body: bookingData
      }),
      invalidatesTags: ['Bookings', 'Properties']
    }),
    getBookings: builder.query<Booking[], void>({
      query: () => '/bookings',
      providesTags: ['Bookings']
    }),
    updateBooking: builder.mutation<
      Booking,
      { booking_id: number; status: 'pending' | 'confirmed' | 'cancelled' }
    >({
      query: ({ booking_id, status }) => ({
        url: `/bookings/${booking_id}`,
        method: 'PUT',
        body: { status }
      }),
      invalidatesTags: ['Bookings']
    }),
    createPaymentIntent: builder.mutation<
      { client_secret: string; payment_intent_id: string; amount: number },
      { booking_id: number }
    >({
      query: body => ({
        url: '/payments/create-intent',
        method: 'POST',
        body
      })
    }),

    confirmPayment: builder.mutation<
      Payment,
      { booking_id: number; payment_intent_id: string }
    >({
      query: body => ({
        url: '/payments/confirm',
        method: 'POST',
        body
      }),
      invalidatesTags: ['Payments', 'Bookings']
    })
  })
});

export const {
  useLoginUserMutation,
  useRegisterUserMutation,
  useLogoutUserMutation,
  useGetPropertiesQuery,
  useGetPropertyQuery,
  useAddPropertyMutation,
  useUpdatePropertyMutation,
  useDeletePropertyMutation,
  useCreateBookingMutation,
  useGetBookingsQuery,
  useUpdateBookingMutation,
  useCreatePaymentIntentMutation,
  useConfirmPaymentMutation
} = api;
