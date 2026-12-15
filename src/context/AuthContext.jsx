import { createContext, useContext, useState } from 'react';
import { useWalletContext } from './WalletContext';

const AuthContext = createContext(null);

const DEFAULT_USER = {
  id: 'usr-aethx-01',
  name: 'User',
  email: 'user@aetherisdefi.io',
  rank: 'R3 - Gold',
  rankCode: 'R3',
  leaderboardPosition: 42,
  joinedAt: 'Nov 18, 2025 • 13:07',
  twoFactorEnabled: false,
  preferences: {
    language: 'English',
    theme: 'Dark',
    dashboardView: 'Standard',
    currency: 'USDT ($)',
    timezone: '(UTC+5:30) India',
    notifications: {
      email: true,
      push: true,
      rewards: true,
      rankUpdates: true,
    },
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(DEFAULT_USER);
  const { isConnected, disconnectWallet } = useWalletContext();

  const updateProfile = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }));
  };

  const updatePreferences = (updates) => {
    setUser((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...updates },
    }));
  };

  const toggleNotificationPref = (key) => {
    setUser((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        notifications: {
          ...prev.preferences.notifications,
          [key]: !prev.preferences.notifications[key],
        },
      },
    }));
  };

  const toggleTwoFactor = () => {
    setUser((prev) => ({ ...prev, twoFactorEnabled: !prev.twoFactorEnabled }));
  };

  const logout = async () => {
    await disconnectWallet();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: isConnected,
        updateProfile,
        updatePreferences,
        toggleNotificationPref,
        toggleTwoFactor,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
