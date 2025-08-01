import { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { useNavigate } from 'react-router-dom';

type Props = {
  children: React.ReactNode;
};

export const AuthProvider = ({ children }: Props) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/plugins/my-first-plugin/login', { replace: true });
    }
  }, [isAuthenticated, isAuthorized, navigate]);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isAuthorized,
        setIsAuthenticated,
        setIsAuthorized,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
