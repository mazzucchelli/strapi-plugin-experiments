import { Main } from '@strapi/design-system';
import { useIntl } from 'react-intl';

import { getTranslation } from '../utils/getTranslation';

const UnauthorizedPage = () => {
  const { formatMessage } = useIntl();

  return (
    <Main>
      <p>
        <h1>{formatMessage({ id: getTranslation('page.unauthorized.title') })}</h1>
      </p>
    </Main>
  );
};

export { UnauthorizedPage };
