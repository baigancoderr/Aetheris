import { createContext, useContext, useState } from 'react';
import toast from 'react-hot-toast';
import { BSC_NETWORK_CONFIG, isWeb3ProviderAvailable } from '../services/contractService';

const WalletContext = createContext(null);

const DEMO_WALLET_ADDRESS = '0xDemo7a3f8491C2E5409B3A1890F29e2b';

export function WalletProvider({ children }) {
  const [walletAddress, setWalletAddress] = useState(DEMO_WALLET_ADDRESS);
  const [isConnected, setIsConnected] = useState(true);
  const [isDemoWallet, setIsDemoWallet] = useState(true);
  const [network, setNetwork] = useState(BSC_NETWORK_CONFIG.chainName);
  const [isConnecting, setIsConnecting] = useState(false);
  const [walletModalOpen, setWalletModalOpen] = useState(false);

  const connectWallet = async (providerType = 'demo') => {
    setIsConnecting(true);
    try {
      if (providerType === 'metamask' && isWeb3ProviderAvailable()) {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        if (accounts && accounts[0]) {
          setWalletAddress(accounts[0]);
          setIsConnected(true);
          setIsDemoWallet(false);
          setNetwork(BSC_NETWORK_CONFIG.chainName);
          setWalletModalOpen(false);
          toast.success('Web3 wallet connected (Contract deployment pending)');
          return;
        }
      }

      // Fallback / Explicit Demo Preview Wallet Connection
      await new Promise((resolve) => setTimeout(resolve, 350));
      setWalletAddress(DEMO_WALLET_ADDRESS);
      setIsConnected(true);
      setIsDemoWallet(true);
      setNetwork(BSC_NETWORK_CONFIG.chainName);
      setWalletModalOpen(false);
      toast.success(
        providerType === 'metamask'
          ? 'No Web3 extension detected — connected Demo Preview Wallet'
          : 'Connected Demo Preview Wallet on BNB Smart Chain'
      );
    } catch (err) {
      toast.error(err?.message || 'Wallet connection cancelled');
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
    setIsConnected(false);
    setIsDemoWallet(false);
    toast('Wallet disconnected', { icon: '🔌' });
  };

  const switchNetwork = (targetNetwork) => {
    setNetwork(targetNetwork);
    toast.success(`Selected ${targetNetwork} (Demo View)`);
  };

  return (
    <WalletContext.Provider
      value={{
        walletAddress,
        isConnected,
        isDemoWallet,
        network,
        isConnecting,
        walletModalOpen,
        setWalletModalOpen,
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
