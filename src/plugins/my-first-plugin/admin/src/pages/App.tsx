import { Page } from '@strapi/strapi/admin';
import { Routes, Route } from 'react-router-dom';

import { ProtectedLayout } from '../components/ProtectedLayout';

import { HomePage } from './HomePage';
import { LoginPage } from './LoginPage';
import { UnauthorizedPage } from './UnauthorizedPage';
import { AuthProvider } from '../features/auth/AuthProvider';
import { AuthHeader } from '../features/auth/AuthHeader';
import { Flex } from '@strapi/design-system';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Flex padding={10} minHeight="100vh" alignItems="start" justifyContent="stretch">
        <AuthProvider>
          <Flex direction="column" gap={4} style={{ width: '100%' }}>
            <AuthHeader />
            <Routes>
              <Route path="/" element={<ProtectedLayout />}>
                <Route index element={<HomePage />} />
              </Route>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/unauthorized" element={<UnauthorizedPage />} />
              <Route path="*" element={<Page.Error />} />
            </Routes>
          </Flex>
        </AuthProvider>
      </Flex>
    </QueryClientProvider>
  );
};

export { App };
