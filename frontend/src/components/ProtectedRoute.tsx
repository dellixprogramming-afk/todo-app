import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { token, loading, verifyToken } = useAuth();
  const [isValidating, setIsValidating] = useState(true);
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const check = async () => {
      if (token) {
        const valid = await verifyToken();
        setIsValid(valid);
      } else {
        setIsValid(false);
      }
      setIsValidating(false);
    };
    check();
  }, [token, verifyToken]);

  if (loading || isValidating) {
    return <LoadingSpinner />;
  }

  return isValid ? <>{children}</> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
