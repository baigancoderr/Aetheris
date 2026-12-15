import { createContext, useContext, useState } from 'react';
import { useAppKit, useAppKitAccount, useAppKitNetwork, useDisconnect } from '@reown/appkit/react';
import { bsc, bscTestnet } from '@reown/appkit/networks';
import toast from 'react-hot-toast';

const WalletContext = createContext(null);

export function WalletProvider({ children }) {
  const { open } = useAppKit();
  const { address, isConnected, status } = useAppKitAccount();
  const { caipNetwork, switchNetwork: switchAppKitNetwork } = useAppKitNetwork();
  const { disconnect } = useDisconnect();
  const [walletModalOpen, setWalletModalOpen] = useState(false);

  const network = caipNetwork?.name || 'BNB Smart Chain';
  const isConnecting = status === 'connecting' || status === 'reconnecting';

  const openConnectModal = () => {
    open();
  };

  const connectWallet = async () => {
    setWalletModalOpen(false);
    await open();
  };

  const disconnectWallet = async () => {
    try {
      await disconnect();
      setWalletModalOpen(false);
      toast('Wallet disconnected', { icon: '🔌' });
    } catch (err) {
      toast.error(err?.message || 'Failed to disconnect wallet');
    }
  };

  const switchNetwork = async (targetNetworkName) => {
    try {
      const target =
        targetNetworkName === 'BSC Testnet' ? bscTestnet : bsc;
      await switchAppKitNetwork(target);
      toast.success(`Switched to ${target.name}`);
    } catch (err) {
      toast.error(err?.message || `Could not switch to ${targetNetworkName}`);
    }
  };

  return (
    <WalletContext.Provider
      value={{
        walletAddress: address || null,
        isConnected: Boolean(isConnected && address),
        network,
        isConnecting,
        walletModalOpen,
        setWalletModalOpen,
        openConnectModal,
        connectWallet,
        disconnectWallet,
        switchNetwork,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWalletContext() {
  const ctx = useContext(WalletContext);
  if (!ctx) {
    throw new Error('useWalletContext must be used inside WalletProvider');
  }
  return ctx;
}
