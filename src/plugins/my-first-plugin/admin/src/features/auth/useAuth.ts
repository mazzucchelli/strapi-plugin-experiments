// export const useAuth = () => {
//   const isAuthorized = false; // Replace with actual authorization logic
//   const isAuthenticated = true; // Replace with actual authentication logic

//   const login = () => {
//     // Implement login logic
//   };

//   const logout = () => {
//     // Implement logout logic
//   };

//   return {
//     isAuthorized,
//     isAuthenticated,
//     login,
//     logout,
//   };
// };

import { useContext } from 'react';
import { AuthContext } from './AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
