import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { WalletProvider } from './context/WalletContext';
import { DashboardProvider } from './context/DashboardContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <WalletProvider>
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
        </WalletProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
