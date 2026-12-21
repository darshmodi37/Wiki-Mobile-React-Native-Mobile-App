import React, { createContext, useContext, useState } from 'react';

export type UserRole = 'ADMIN' | 'EDITOR' | 'GROUP_ADMIN' | 'READER';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  authProvider: 'keycloak' | 'local';
}

interface AuthContextValue {
  isAuthenticated: boolean;
  user: AuthUser | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signInSSO: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const signIn = async (_email: string, _password: string) => {
    setIsLoading(true);
    try {
      // TODO: POST /api/auth/login with email/password, store JWT
    } finally {
      setIsLoading(false);
    }
  };

  const signInSSO = async () => {
    setIsLoading(true);
    try {
      // TODO: Initiate Keycloak OIDC Authorization Code + PKCE flow
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    setUser(null);
    // TODO: Revoke token and clear storage
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: user !== null,
        user,
        isLoading,
        signIn,
        signInSSO,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
