import { Wallet, ShieldAlert, Check, Copy, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from './Modal';
import GoldButton from './GoldButton';
import useWallet from '../../hooks/useWallet';
import { shortenAddress } from '../../utils/formatCurrency';

export default function WalletConnect() {
  const {
    walletAddress,
    isConnected,
    isDemoWallet,
    network,
    isConnecting,
    walletModalOpen,
    setWalletModalOpen,
    connectWallet,
    disconnectWallet,
  } = useWallet();

  const copyAddress = () => {
    if (!walletAddress) return;
    navigator.clipboard?.writeText(walletAddress);
    toast.success('Wallet address copied');
  };

  return (
    <Modal
      isOpen={walletModalOpen}
      onClose={() => setWalletModalOpen(false)}
      title={isConnected ? 'Connected Wallet' : 'Connect Web3 Wallet'}
      subtitle="BNB Smart Chain (BEP-20) • Contract Integration Pending"
    >
      <div className="space-y-4">
        <div className="rounded-xl bg-[#F5B51B]/8 border border-[#F5B51B]/30 p-3.5 flex items-start gap-3 text-xs text-[#E5E5E5] leading-relaxed">
          <ShieldAlert className="w-4 h-4 text-[#F5B51B] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#FFE08A]">Demo Preview Mode:</strong> Smart contract
            deployment on BNB Smart Chain is pending. Connecting a wallet prepares the UI for
            future <span className="font-mono">ethers.js / viem</span> transactions without
            submitting live on-chain transfers.
          </p>
        </div>

        {isConnected ? (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#0A0A0A] border border-white/10 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-[#A5A5A5]">
                <span>Active Address</span>
                <span className="text-[#16C784] font-medium">
                  {isDemoWallet ? 'Demo Preview Wallet' : 'Injected Web3 Wallet'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-sm text-white truncate">
                  {shortenAddress(walletAddress, 10, 8)}
                </span>
                <button
                  type="button"
                  onClick={copyAddress}
                  className="p-1.5 rounded-lg text-[#F5B51B] hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Copy address"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[#A5A5A5]">Network</span>
                <span className="text-[#FFE08A] font-medium">{network}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <GoldButton variant="outline" onClick={() => setWalletModalOpen(false)}>
                Close
              </GoldButton>
              <GoldButton
                variant="danger"
                onClick={() => {
                  disconnectWallet();
                  setWalletModalOpen(false);
                }}
              >
                <LogOut className="w-4 h-4" />
                Disconnect
              </GoldButton>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <button
              type="button"
              disabled={isConnecting}
              onClick={() => connectWallet('metamask')}
              className="w-full flex items-center justify-between p-4 rounded-xl bg-[#0A0A0A] border border-[#F5B51B]/35 hover:border-[#F5B51B] hover:bg-[#F5B51B]/8 transition-all text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F5B51B]/15 flex items-center justify-center text-[#F5B51B]">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">MetaMask / Injected BSC Wallet</p>
                  <p className="text-xs text-[#A5A5A5]">Connect browser Web3 extension on BNB Smart Chain</p>
                </div>
              </div>
              <span className="text-xs font-medium text-[#FFE08A]">Connect</span>
            </button>

            <button
              type="button"
              disabled={isConnecting}
              onClick={() => connectWallet('demo')}
              className="w-full flex items-center justify-between p-4 rounded-xl bg-[#0A0A0A] border border-white/15 hover:border-[#F5B51B]/60 hover:bg-white/[0.04] transition-all text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1677FF]/15 flex items-center justify-center text-[#60A5FA]">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Demo Preview Wallet</p>
                  <p className="text-xs text-[#A5A5A5]">Explore staking, referrals, and withdrawals with demo state</p>
                </div>
              </div>
              <span className="text-xs font-medium text-[#60A5FA]">Preview</span>
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}
