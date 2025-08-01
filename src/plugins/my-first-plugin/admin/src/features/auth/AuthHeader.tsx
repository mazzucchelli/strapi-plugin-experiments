import { NavLink } from 'react-router-dom';
import { useAuth } from './useAuth';
import { LinkButton, Button, Flex } from '@strapi/design-system';
import { useDemoQuery } from '../../hooks/useDemoQuery';

export const AuthHeader = () => {
  const { data } = useDemoQuery();
  const { isAuthenticated, setIsAuthenticated } = useAuth();

  return (
    <Flex
      tag="section"
      background="neutral0"
      borderColor="neutral150"
      alignItems="stretch"
      gap={6}
      hasRadius
      padding={6}
    >
      <pre>{JSON.stringify(data, null, 2)}</pre>
      <LinkButton
        tag={NavLink}
        to="/plugins/my-first-plugin/login"
        disabled={isAuthenticated}
        onClick={() => setIsAuthenticated(true)}
      >
        Login
      </LinkButton>
      <Button disabled={!isAuthenticated} onClick={() => setIsAuthenticated(false)}>
        Logout
      </Button>
    </Flex>
  );
};
