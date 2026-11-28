/**
 * Smart Contract & Web3 Service Layer (Ready for ethers.js / viem integration)
 *
 * IMPORTANT: No mainnet contracts are currently deployed or bound to this frontend.
 * All actions return clearly labeled demo preview payloads until real BSC smart contract
 * addresses and wallet providers (window.ethereum / WalletConnect) are wired in.
 */

export const BSC_NETWORK_CONFIG = {
  chainIdHex: '0x38',
  chainIdDecimal: 56,
  chainName: 'BNB Smart Chain',
  nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 },
  rpcUrl: 'https://bsc-dataseed.binance.org/',
  blockExplorerUrl: 'https://bscscan.com',
};

export const CONTRACT_REGISTRY = {
  aethxToken: {
    label: '$AETHX Token (BEP-20)',
    address: null,
    status: 'Pending Deployment',
    standard: 'BEP-20 Fixed Supply (21,000,000)',
  },
  stakingRouter: {
    label: 'AETHERIS Staking & 70/15/10/5 Router',
    address: null,
    status: 'Pending Deployment',
    standard: 'Automated Buy-and-Pair Splitter',
  },
  usdtToken: {
    label: 'USDT (BSC-USD Reference)',
    address: '0x55d398326f99059fF775485246999027B3197955',
    status: 'BSC Mainnet Reference',
    standard: 'BEP-20 Stablecoin',
  },
  liquidityPool: {
    label: 'PancakeSwap V3 Concentrated Pool',
    address: null,
    status: 'Pending Deployment',
    standard: 'V3 Single-Sided Ascending Bands',
  },
  securityVault: {
    label: 'Protocol Security & Proof-of-Reserve Vault',
    address: null,
    status: 'Pending Deployment',
    standard: 'Multi-Sig Reserve',
  },
  burnAddress: {
    label: 'Permanent Burn Address',
    address: '0x000000000000000000000000000000000000dEaD',
    status: 'Standard Dead Address',
    standard: 'Irreversible Token Burn',
  },
};

export function isWeb3ProviderAvailable() {
  return typeof window !== 'undefined' && Boolean(window.ethereum);
}

/**
 * Prepares a staking deposit payload for future ethers.js / viem execution.
 * Clearly marks execution as demo preview — does NOT claim on-chain settlement.
 */
export async function prepareStakingDeposit({ walletAddress, planId, amountUSDT, autoCompound }) {
  if (!walletAddress) {
    throw new Error('Connect a wallet before preparing a staking deposit.');
  }
  if (Number(amountUSDT) < 10) {
    throw new Error('Minimum staking deposit is $10 USDT.');
  }

  // Simulate short async validation delay
  await new Promise((resolve) => setTimeout(resolve, 450));

  return {
    mode: 'DEMO_PREVIEW',
    pendingContractIntegration: true,
    walletAddress,
    planId,
    amountUSDT: Number(amountUSDT),
    autoCompound: Boolean(autoCompound),
    splitterBreakdown: {
      lpMarketBuy: +(Number(amountUSDT) * 0.35).toFixed(2),
      lpUsdtPair: +(Number(amountUSDT) * 0.35).toFixed(2),
      buybackAndBurn: +(Number(amountUSDT) * 0.15).toFixed(2),
      creatorAndOps: +(Number(amountUSDT) * 0.10).toFixed(2),
      securityReserve: +(Number(amountUSDT) * 0.05).toFixed(2),
    },
    createdAt: new Date().toISOString(),
  };
}

/**
 * Prepares a withdrawal request adhering to the $500 / 24h cooling rule and Turbo Wallet split.
 */
export async function prepareWithdrawalRequest({
  walletAddress,
  amountUSDT,
  sourceType, // 'staking' | 'referral' | 'rank'
  cumulative24hUSDT = 0,
}) {
  if (!walletAddress) {
    throw new Error('Connect a wallet before requesting a withdrawal.');
  }
  const amount = Number(amountUSDT);
  if (amount <= 0) {
    throw new Error('Enter a valid withdrawal amount greater than $0.');
  }

  await new Promise((resolve) => setTimeout(resolve, 400));

  const feeRate = sourceType === 'referral' ? 0.02 : sourceType === 'rank' ? 0.05 : 0;
  const feeAmount = +(amount * feeRate).toFixed(2);
  const afterFee = +(amount - feeAmount).toFixed(2);

  // Turbo Wallet 70/30 split applies to referral and leadership income
  const isTurboIncome = sourceType === 'referral' || sourceType === 'rank';
  const directWithdrawable = isTurboIncome ? +(afterFee * 0.7).toFixed(2) : afterFee;
  const activationWalletCredit = isTurboIncome ? +(afterFee * 0.3).toFixed(2) : 0;

  const requiresCooling = cumulative24hUSDT + directWithdrawable >= 500;
  const coolingEndsAt = requiresCooling ? Date.now() + 24 * 60 * 60 * 1000 : null;

  return {
    mode: 'DEMO_PREVIEW',
    pendingContractIntegration: true,
    requestedAmount: amount,
    feeRate,
    feeAmount,
    netWithdrawable: directWithdrawable,
    activationWalletCredit,
    requiresCooling,
    coolingEndsAt,
    status: requiresCooling ? 'Cooling (24h)' : 'Ready (Demo Preview)',
    createdAt: new Date().toISOString(),
  };
}
