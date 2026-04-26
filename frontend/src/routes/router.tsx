import { createBrowserRouter } from 'react-router';
import AuthLayout from '../layouts/authLayout';
import AppLayout from '../layouts/appLayout';
import Login from '../pages/auth/loginPage';
import Register from '../pages/auth/registerPage';
import Home from '../pages/home';
import PropertyDetails from '../pages/tenant/propertyDetails';
import Payments from '../pages/tenant/payment';
import Bookings from '../pages/tenant/bookings';
import EditProperty from '../pages/landlord/editProperty';
import AddProperty from '../pages/landlord/addProperty';

const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        path: '/login',
        element: <Login />
      },
      {
        path: '/register',
        element: <Register />
      }
    ]
  },
  {
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <Home />
      },

      // Tenant routes
      {
        path: '/properties/:id',
        element: <PropertyDetails />
      },
      { path: '/bookings', element: <Bookings /> },
      { path: '/payments/:bookingId', element: <Payments /> },

      // Landlord routes
      { path: '/add-property', element: <AddProperty /> },
      { path: '/edit-property/:id', element: <EditProperty /> }
    ]
  }
]);

export default router;
