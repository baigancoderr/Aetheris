import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { WagmiProvider } from 'wagmi';
import { QueryClientProvider } from '@tanstack/react-query';
import { wagmiAdapter, queryClient } from './config/reownConfig';
import { WalletProvider } from './context/WalletContext';
import { AuthProvider } from './context/AuthContext';
import { DashboardProvider } from './context/DashboardContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <WalletProvider>
            <AuthProvider>
              <DashboardProvider>
                <AppRoutes />
                <Toaster
                  position="top-right"
                  toastOptions={{
                    duration: 3500,
                    style: {
                      background: '#12100C',
                      color: '#FFFFFF',
                      border: '1px solid rgba(245, 181, 27, 0.55)',
                      borderRadius: '12px',
                      fontSize: '13px',
                    },
                    success: {
                      iconTheme: { primary: '#16C784', secondary: '#050505' },
                    },
                    error: {
                      iconTheme: { primary: '#FF4D4D', secondary: '#050505' },
                    },
                  }}
                />
              </DashboardProvider>
            </AuthProvider>
          </WalletProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
