import { useWalletContext } from '../context/WalletContext';

export function useWallet() {
  return useWalletContext();
}

export default useWallet;
