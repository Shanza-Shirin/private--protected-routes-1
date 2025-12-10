import React, { useContext } from 'react';
import { userContext } from './ContextProvider';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, roles }) => {
  const { role, authenticated } = useContext(userContext);

  // If not logged in
  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  // If logged in but does not have access
  if (!roles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
