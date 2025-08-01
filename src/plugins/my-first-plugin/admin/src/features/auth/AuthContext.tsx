import { createContext } from 'react';

export type AuthContextType = {
  isAuthenticated: boolean;
  isAuthorized: boolean;
  setIsAuthenticated: (value: boolean) => void;
  setIsAuthorized: (value: boolean) => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
