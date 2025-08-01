import { Suspense, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Button, Flex } from '@strapi/design-system';

import { useAuth } from '../features/auth/useAuth';

export const ProtectedLayout = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isAuthorized } = useAuth();

  useEffect(() => {
    if (isAuthorized) {
      navigate('/plugins/my-first-plugin/unauthorized', { replace: true });
    }

    if (!isAuthenticated) {
      navigate('/plugins/my-first-plugin/login', { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, isAuthorized, navigate]);

  return (
    <Suspense fallback={<>Loading...</>}>
      <Outlet />
    </Suspense>
  );
};
