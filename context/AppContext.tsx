import React, { createContext, useContext, useState } from 'react';
import { CURRENT_USER, User } from '@/constants/MockData';

type AppContextType = {
  isLoggedIn: boolean;
  user: User;
  login: (email: string, password: string) => void;
  logout: () => void;
};

const AppContext = createContext<AppContextType>({} as AppContextType);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user] = useState<User>(CURRENT_USER);

  const login = (_email: string, _password: string) => {
    setIsLoggedIn(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  return (
    <AppContext.Provider value={{ isLoggedIn, user, login, logout }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
