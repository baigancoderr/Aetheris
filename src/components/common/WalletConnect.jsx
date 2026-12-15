import { Wallet, ShieldCheck, Copy, LogOut, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from './Modal';
import GoldButton from './GoldButton';
import useWallet from '../../hooks/useWallet';
import { shortenAddress } from '../../utils/formatCurrency';

export default function WalletConnect() {
  const {
    walletAddress,
    isConnected,
    network,
    isConnecting,
    walletModalOpen,
    setWalletModalOpen,
    openConnectModal,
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
      title={isConnected ? 'Connected Wallet' : 'Connect Wallet'}
      subtitle="BNB Smart Chain (BEP-20) • Powered by Reown"
    >
      <div className="space-y-4">
        <div className="rounded-xl bg-[#F5B51B]/8 border border-[#F5B51B]/30 p-3.5 flex items-start gap-3 text-xs text-[#E5E5E5] leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-[#F5B51B] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#FFE08A]">Reown Web3 Connection:</strong> Connect securely via
            MetaMask, Trust Wallet, WalletConnect, or social/email login.
          </p>
        </div>

        {isConnected ? (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#0A0A0A] border border-white/10 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-[#A5A5A5]">
                <span>Active Address</span>
                <span className="text-[#16C784] font-medium">Connected</span>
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

            <div className="flex flex-wrap items-center justify-end gap-3">
              <GoldButton
                variant="outline"
                onClick={() => {
                  setWalletModalOpen(false);
                  openConnectModal();
                }}
              >
                <ExternalLink className="w-4 h-4" />
                Account Modal
              </GoldButton>
              <GoldButton
                variant="danger"
                onClick={() => {
                  disconnectWallet();
                }}
              >
                <LogOut className="w-4 h-4" />
                Disconnect
              </GoldButton>
            </div>
          </div>
        ) : (
          <GoldButton
            fullWidth
            size="lg"
            disabled={isConnecting}
            onClick={() => {
              setWalletModalOpen(false);
              openConnectModal();
            }}
          >
            <Wallet className="w-4 h-4" />
            {isConnecting ? 'Connecting...' : 'Connect with Reown'}
          </GoldButton>
        )}
      </div>
    </Modal>
  );
}
