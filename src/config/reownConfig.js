import { createAppKit } from '@reown/appkit/react';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { bsc, bscTestnet } from '@reown/appkit/networks';
import { QueryClient } from '@tanstack/react-query';

export const REOWN_PROJECT_ID = '960eea62ad5bced43a75e71454c8665d';

export const queryClient = new QueryClient();

export const networks = [bsc, bscTestnet];

export const wagmiAdapter = new WagmiAdapter({
  networks,
  projectId: REOWN_PROJECT_ID,
  ssr: false,
});

const metadata = {
  name: 'AETHERIS DEFI ($AETHX)',
  description:
    'BNB Smart Chain decentralized finance ecosystem featuring $AETHX staking, PancakeSwap V3 liquidity, and leadership rewards.',
  url: typeof window !== 'undefined' ? window.location.origin : 'https://aetherisdefi.com',
  icons: ['/favicon.png'],
};

createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId: REOWN_PROJECT_ID,
  metadata,
  features: {
    analytics: true,
    email: true,
    socials: ['google', 'x', 'discord', 'apple'],
  },
  themeMode: 'dark',
  themeVariables: {
    '--w3m-accent': '#F5B51B',
    '--w3m-border-radius-master': '12px',
  },
});
