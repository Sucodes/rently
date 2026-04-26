import React, { type PropsWithChildren } from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAppSelector } from '../services/hooks';

const ProtectedRoute: React.FC<PropsWithChildren> = ({ children }) => {
  const isAuthenticated = useAppSelector(state => state.auth.access_token);
  const location = useLocation();

  return isAuthenticated !== null ? (
    children
  ) : (
    <Navigate to={'/login'} state={{ from: location }} replace />
  );
};

export default ProtectedRoute;
