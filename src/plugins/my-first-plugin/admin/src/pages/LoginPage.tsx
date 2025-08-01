import { Main } from '@strapi/design-system';
import { useIntl } from 'react-intl';

import { getTranslation } from '../utils/getTranslation';
import { Button, Flex } from '@strapi/design-system';
import { useAuth } from '../features/auth/useAuth';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const { formatMessage } = useIntl();
  const { setIsAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <Main width="100%">
      <Flex
        tag="section"
        background="neutral0"
        borderColor="neutral150"
        alignItems="stretch"
        gap={6}
        hasRadius
        padding={6}
        width="100%"
      >
        <h1>{formatMessage({ id: getTranslation('page.login.title') })}</h1>
        <Button
          variant="secondary"
          onClick={() => {
            setIsAuthenticated(true);
            navigate('/plugins/my-first-plugin', { replace: true });
          }}
        >
          Set Authenticated
        </Button>
      </Flex>
    </Main>
  );
};

export { LoginPage };
