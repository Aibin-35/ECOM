import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  name: string;
  email: string;
  isGuest?: boolean;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  loginAsGuest: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('electro_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('electro_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    // Simulate API Call
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Fake database lookup
    const usersJson = localStorage.getItem('electro_registered_users');
    let registeredUsers = usersJson ? JSON.parse(usersJson) : [];
    
    // Check default test credentials
    if (email === 'buyer@electrohub.com' && password === 'password123') {
      const newUser = { name: 'Electro Buyer', email };
      setUser(newUser);
      localStorage.setItem('electro_user', JSON.stringify(newUser));
      setIsLoading(false);
      return true;
    }

    const foundUser = registeredUsers.find((u: any) => u.email === email && u.password === password);
    if (foundUser) {
      const newUser = { name: foundUser.name, email: foundUser.email };
      setUser(newUser);
      localStorage.setItem('electro_user', JSON.stringify(newUser));
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    // Simulate API Call
    await new Promise((resolve) => setTimeout(resolve, 800));

    const usersJson = localStorage.getItem('electro_registered_users');
    let registeredUsers = usersJson ? JSON.parse(usersJson) : [];

    // Check if user already exists
    if (registeredUsers.some((u: any) => u.email === email) || email === 'buyer@electrohub.com') {
      setIsLoading(false);
      return false; // User exists
    }

    registeredUsers.push({ name, email, password });
    localStorage.setItem('electro_registered_users', JSON.stringify(registeredUsers));

    const newUser = { name, email };
    setUser(newUser);
    localStorage.setItem('electro_user', JSON.stringify(newUser));
    setIsLoading(false);
    return true;
  };

  const loginAsGuest = () => {
    const guestUser = { name: 'Guest Buyer', email: 'guest@electrohub.com', isGuest: true };
    setUser(guestUser);
    localStorage.setItem('electro_user', JSON.stringify(guestUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('electro_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        loginAsGuest,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
