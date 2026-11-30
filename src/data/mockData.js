/**
 * Demo Dataset for AETHERIS DEFI ($AETHX) Dashboard
 * All numerical figures, user positions, and historical entries below are clearly labeled
 * as Demo Data for UI demonstration prior to live BNB Smart Chain smart contract deployment.
 */

export const PROTOCOL_METRICS = {
  tokenName: 'AETHERIS DEFI',
  symbol: '$AETHX',
  network: 'BNB Smart Chain (BEP-20)',
  totalFixedSupply: 21_000_000,
  floorPriceDesign: 0.25,
  currentDemoPrice: 0.25,
  priceChange24h: 4.21,
  initialFDV: 5_250_000,
  totalStakingVolume: 1_425_000,
  totalDeposited: 2_487_250,
  totalBurnedDemo: 748_560,
  totalBuybackUSDT: 125_430,
  circulatingSupplyDemo: 20_251_440,
  securityReserveUSDT: 100_000,
  lockedLpUSDT: 1_075_000,
  dexAllocationTokens: 8_400_000,
  baseFloorTokens: 100_000,
  baseFloorUSDT: 25_000,
  ascendingBandTokens: 8_300_000,
  sellTaxTotal: 9.9,
  sellTaxBreakdown: { burn: 4, liquidity: 2, staking: 2, creator: 1.9 },
  foundingPioneers: {
    seats: 250,
    perSeatUSDT: 250,
    totalUSDT: 62_500,
    stakingReserve: 25_000,
    lpFloor: 25_000,
    devOps: 12_500,
  },
};

export const TOKEN_ALLOCATIONS = [
  { name: 'PancakeSwap DEX Liquidity', share: 40, tokens: 8_400_000, governance: '2-Year PinkSale Lock (V3 Bands)', color: '#F5B51B' },
  { name: 'Community Yield Staking', share: 30, tokens: 6_300_000, governance: 'Staking Reward Vault', color: '#D99000' },
  { name: 'Core Team & Development', share: 14, tokens: 2_940_000, governance: '10% unlock per $500K volume milestone', color: '#1677FF' },
  { name: 'Daily Level Halving Rewards', share: 6, tokens: 1_260_000, governance: 'Algorithmic daily pool distribution', color: '#A855F7' },
  { name: 'Protocol & Security Reserve', share: 5, tokens: 1_050_000, governance: 'Multi-sig emergency & floor reserve', color: '#16C784' },
  { name: 'Rank Holders & Royalty Vault', share: 5, tokens: 1_050_000, governance: 'Quarterly R1–R5 leadership distribution', color: '#FFE08A' },
];

export const PRICE_HISTORY_BY_RANGE = {
  '1D': [
    { time: '00:00', price: 0.2500, volume: 18400 },
    { time: '03:00', price: 0.2528, volume: 21500 },
    { time: '06:00', price: 0.2554, volume: 27800 },
    { time: '09:00', price: 0.2531, volume: 23900 },
    { time: '12:00', price: 0.2568, volume: 34200 },
    { time: '15:00', price: 0.2542, volume: 29400 },
    { time: '18:00', price: 0.2519, volume: 25100 },
    { time: '21:00', price: 0.2508, volume: 22300 },
    { time: 'Now', price: 0.2500, volume: 26800 },
  ],
  '7D': [
    { time: 'Day 1', price: 0.2500, volume: 82000 },
    { time: 'Day 2', price: 0.2540, volume: 96400 },
    { time: 'Day 3', price: 0.2595, volume: 112000 },
    { time: 'Day 4', price: 0.2570, volume: 104500 },
    { time: 'Day 5', price: 0.2620, volume: 138000 },
    { time: 'Day 6', price: 0.2580, volume: 121000 },
    { time: 'Day 7', price: 0.2500, volume: 118500 },
  ],
  '30D': [
    { time: 'Nov 01', price: 0.2500, volume: 210000 },
    { time: 'Nov 06', price: 0.2560, volume: 265000 },
    { time: 'Nov 11', price: 0.2630, volume: 312000 },
    { time: 'Nov 16', price: 0.2590, volume: 288000 },
    { time: 'Nov 21', price: 0.2685, volume: 356000 },
    { time: 'Nov 26', price: 0.2610, volume: 329000 },
    { time: 'Today', price: 0.2500, volume: 342000 },
  ],
  '1M': [
    { time: 'Wk 1', price: 0.2500, volume: 410000 },
    { time: 'Wk 2', price: 0.2580, volume: 520000 },
    { time: 'Wk 3', price: 0.2640, volume: 615000 },
    { time: 'Wk 4', price: 0.2500, volume: 580000 },
  ],
  '3M': [
    { time: 'Sep', price: 0.2500, volume: 950000 },
    { time: 'Oct', price: 0.2640, volume: 1340000 },
    { time: 'Nov', price: 0.2500, volume: 1425000 },
  ],
  '1Y': [
    { time: 'Q1', price: 0.2500, volume: 420000 },
    { time: 'Q2', price: 0.2580, volume: 890000 },
    { time: 'Q3', price: 0.2670, volume: 1210000 },
    { time: 'Q4', price: 0.2500, volume: 1425000 },
  ],
};

export const INITIAL_STAKES = [
  {
    id: 'STK-1041',
    planId: 'plan-90',
    planName: 'Plan 1 (90d)',
    durationDays: 90,
    amountUSDT: 500,
    lockedDailyRate: 0.099,
    startDate: '2026-11-01',
    endDate: '2027-01-30',
    dailyRewardUSDT: 0.495,
    accumulatedRewardUSDT: 13.37,
    daysHeldUnclaimed: 27,
    autoCompound: true,
    status: 'Active',
  },
  {
    id: 'STK-1038',
    planId: 'plan-180',
    planName: 'Plan 2 (180d)',
    durationDays: 180,
    amountUSDT: 1000,
    lockedDailyRate: 0.164,
    startDate: '2026-10-15',
    endDate: '2027-04-13',
    dailyRewardUSDT: 1.64,
    accumulatedRewardUSDT: 70.52,
    daysHeldUnclaimed: 43,
    autoCompound: true,
    status: 'Active',
  },
  {
    id: 'STK-1024',
    planId: 'plan-300',
    planName: 'Plan 3 (300d)',
    durationDays: 300,
    amountUSDT: 750,
    lockedDailyRate: 0.263,
    startDate: '2026-09-10',
    endDate: '2027-07-07',
    dailyRewardUSDT: 1.97,
    accumulatedRewardUSDT: 153.66,
    daysHeldUnclaimed: 78,
    autoCompound: false,
    status: 'Active',
  },
  {
    id: 'STK-1012',
    planId: 'plan-600',
    planName: 'Plan 4 (600d)',
    durationDays: 600,
    amountUSDT: 1500,
    lockedDailyRate: 0.384,
    startDate: '2026-08-01',
    endDate: '2028-03-23',
    dailyRewardUSDT: 5.76,
    accumulatedRewardUSDT: 685.44,
    daysHeldUnclaimed: 118,
    autoCompound: true,
    status: 'Active',
  },
];

export const LEADERSHIP_RANKS = [
  {
    code: 'R1',
    name: 'Bronze',
    totalVolume: 10_000,
    strongLegReq: 5_000,
    otherLegsReq: 5_000,
    roiShare: '1.0% daily team ROI share',
    extra: '50:50 balanced volume qualification',
    color: '#CD7F32',
  },
  {
    code: 'R2',
    name: 'Silver',
    totalVolume: 40_000,
    strongLegReq: 20_000,
    otherLegsReq: 20_000,
    roiShare: '2.0% (1% + 1%) cumulative ROI',
    extra: '50:50 balanced volume qualification',
    color: '#CBD5E1',
  },
  {
    code: 'R3',
    name: 'Gold',
    totalVolume: 50_000,
    strongLegReq: 25_000,
    otherLegsReq: 25_000,
    roiShare: '3.0% (1% + 1% + 1%) cumulative ROI',
    extra: 'Current Demo User Rank',
    color: '#F5B51B',
  },
  {
    code: 'R4',
    name: 'Platinum',
    totalVolume: 100_000,
    strongLegReq: 50_000,
    otherLegsReq: 50_000,
    roiShare: '4.0% cumulative ROI override',
    extra: 'Unlocks R5 sponsorship eligibility',
    color: '#A855F7',
  },
  {
    code: 'R5',
    name: 'Diamond Sovereign',
    totalVolume: 200_000,
    strongLegReq: 100_000,
    otherLegsReq: 100_000,
    roiShare: '5.0% ROI + Quarterly Royalty Pool',
    extra: 'Requires 1 R4 in Strong Leg & 1 R4 in Other Legs + Governance Voting',
    color: '#38BDF8',
  },
];

export const REFERRAL_LEVELS = [
  { level: 1, rate: 7.5, requiredStake: 125, requiredDirects: 1, membersCount: 245, volumeUSDT: 32_500, earnedUSDT: 412.8 },
  { level: 2, rate: 5.5, requiredStake: 325, requiredDirects: 2, membersCount: 182, volumeUSDT: 28_750, earnedUSDT: 298.4 },
  { level: 3, rate: 3.5, requiredStake: 525, requiredDirects: 3, membersCount: 141, volumeUSDT: 21_350, earnedUSDT: 164.2 },
  { level: 4, rate: 1.5, requiredStake: 725, requiredDirects: 5, membersCount: 98, volumeUSDT: 15_850, earnedUSDT: 72.15 },
  { level: 5, rate: 0.5, requiredStake: 1225, requiredDirects: 7, membersCount: 75, volumeUSDT: 12_420, earnedUSDT: 28.9 },
];

export const TEAM_TABLE_MEMBERS = [
  { id: 'TM-101', name: 'Aarav Mehta', wallet: '0xDemo...4a18', level: 1, leg: 'Strong Leg', sponsor: 'User (Direct)', rank: 'R2 - Silver', joinDate: '2026-08-14', selfStake: 2500, teamBusiness: 54200, directs: 18, status: 'Active' },
  { id: 'TM-102', name: 'Elena Rostova', wallet: '0xDemo...2c77', level: 1, leg: 'Other Legs', sponsor: 'User (Direct)', rank: 'R2 - Silver', joinDate: '2026-08-19', selfStake: 3100, teamBusiness: 42800, directs: 15, status: 'Active' },
  { id: 'TM-103', name: 'Daniel Brooks', wallet: '0xDemo...0b82', level: 1, leg: 'Other Legs', sponsor: 'User (Direct)', rank: 'R1 - Bronze', joinDate: '2026-09-02', selfStake: 1600, teamBusiness: 28750, directs: 11, status: 'Active' },
  { id: 'TM-104', name: 'Ananya Sharma', wallet: '0xDemo...9c14', level: 1, leg: 'Other Legs', sponsor: 'User (Direct)', rank: 'R1 - Bronze', joinDate: '2026-09-10', selfStake: 1450, teamBusiness: 16400, directs: 9, status: 'Active' },
  { id: 'TM-201', name: 'Priya Nair', wallet: '0xDemo...8c21', level: 2, leg: 'Strong Leg', sponsor: 'Aarav Mehta', rank: 'R1 - Bronze', joinDate: '2026-09-12', selfStake: 1200, teamBusiness: 18400, directs: 8, status: 'Active' },
  { id: 'TM-202', name: 'Karan Malhotra', wallet: '0xDemo...9e44', level: 2, leg: 'Strong Leg', sponsor: 'Aarav Mehta', rank: 'R1 - Bronze', joinDate: '2026-09-21', selfStake: 1850, teamBusiness: 14900, directs: 7, status: 'Active' },
  { id: 'TM-203', name: 'Marcus Chen', wallet: '0xDemo...5a10', level: 2, leg: 'Other Legs', sponsor: 'Elena Rostova', rank: 'R1 - Bronze', joinDate: '2026-10-04', selfStake: 1400, teamBusiness: 15300, directs: 6, status: 'Active' },
  { id: 'TM-204', name: 'Sofia Patel', wallet: '0xDemo...3f91', level: 2, leg: 'Other Legs', sponsor: 'Elena Rostova', rank: 'Member', joinDate: '2026-10-28', selfStake: 0, teamBusiness: 900, directs: 1, status: 'Inactive' },
  { id: 'TM-205', name: 'Zara Khan', wallet: '0xDemo...7d12', level: 2, leg: 'Other Legs', sponsor: 'Daniel Brooks', rank: 'Member', joinDate: '2026-10-12', selfStake: 950, teamBusiness: 8100, directs: 4, status: 'Active' },
  { id: 'TM-301', name: 'Rohan Verma', wallet: '0xDemo...7f09', level: 3, leg: 'Strong Leg', sponsor: 'Priya Nair', rank: 'Member', joinDate: '2026-10-15', selfStake: 600, teamBusiness: 6200, directs: 3, status: 'Active' },
  { id: 'TM-302', name: 'Liam OConnor', wallet: '0xDemo...1a66', level: 3, leg: 'Strong Leg', sponsor: 'Karan Malhotra', rank: 'Member', joinDate: '2026-10-19', selfStake: 850, teamBusiness: 5400, directs: 4, status: 'Active' },
  { id: 'TM-303', name: 'Mei Lin', wallet: '0xDemo...8e30', level: 3, leg: 'Other Legs', sponsor: 'Marcus Chen', rank: 'Member', joinDate: '2026-10-25', selfStake: 720, teamBusiness: 4850, directs: 2, status: 'Active' },
  { id: 'TM-304', name: 'Arjun Rao', wallet: '0xDemo...4b02', level: 3, leg: 'Other Legs', sponsor: 'Zara Khan', rank: 'Member', joinDate: '2026-11-01', selfStake: 0, teamBusiness: 300, directs: 0, status: 'Inactive' },
  { id: 'TM-401', name: 'Neha Kapoor', wallet: '0xDemo...1b55', level: 4, leg: 'Strong Leg', sponsor: 'Rohan Verma', rank: 'Member', joinDate: '2026-11-06', selfStake: 450, teamBusiness: 2100, directs: 2, status: 'Active' },
  { id: 'TM-402', name: 'David Kim', wallet: '0xDemo...6c41', level: 4, leg: 'Strong Leg', sponsor: 'Liam OConnor', rank: 'Member', joinDate: '2026-11-09', selfStake: 520, teamBusiness: 1850, directs: 2, status: 'Active' },
  { id: 'TM-403', name: 'Fatima Al-Mansoor', wallet: '0xDemo...2e88', level: 4, leg: 'Other Legs', sponsor: 'Mei Lin', rank: 'Member', joinDate: '2026-11-12', selfStake: 380, teamBusiness: 1420, directs: 1, status: 'Active' },
  { id: 'TM-501', name: 'Vikram Joshi', wallet: '0xDemo...6d33', level: 5, leg: 'Strong Leg', sponsor: 'Neha Kapoor', rank: 'Member', joinDate: '2026-11-18', selfStake: 250, teamBusiness: 250, directs: 0, status: 'Active' },
  { id: 'TM-502', name: 'Chloe Bennett', wallet: '0xDemo...9a70', level: 5, leg: 'Strong Leg', sponsor: 'David Kim', rank: 'Member', joinDate: '2026-11-20', selfStake: 310, teamBusiness: 620, directs: 1, status: 'Active' },
  { id: 'TM-503', name: 'Siddharth Jain', wallet: '0xDemo...5f19', level: 5, leg: 'Other Legs', sponsor: 'Fatima Al-Mansoor', rank: 'Member', joinDate: '2026-11-23', selfStake: 180, teamBusiness: 180, directs: 0, status: 'Active' },
];

export const TEAM_TREE_DATA = {
  id: 'root',
  name: 'User (You)',
  wallet: '0xDemo...9e2b',
  rank: 'R3 - Gold',
  selfStake: 3750,
  teamBusiness: 125750,
  status: 'Active',
  level: 0,
  children: [
    {
      id: 'm-1',
      name: 'Aarav Mehta',
      wallet: '0xDemo...4a18',
      rank: 'R2 - Silver',
      selfStake: 2500,
      teamBusiness: 54200,
      status: 'Active',
      level: 1,
      leg: 'Strong Leg',
      children: [
        {
          id: 'm-1-1',
          name: 'Priya Nair',
          wallet: '0xDemo...8c21',
          rank: 'R1 - Bronze',
          selfStake: 1200,
          teamBusiness: 18400,
          status: 'Active',
          level: 2,
          children: [
            {
              id: 'm-1-1-1',
              name: 'Rohan Verma',
              wallet: '0xDemo...7f09',
              rank: 'Member',
              selfStake: 600,
              teamBusiness: 6200,
              status: 'Active',
              level: 3,
              children: [
                {
                  id: 'm-1-1-1-1',
                  name: 'Neha Kapoor',
                  wallet: '0xDemo...1b55',
                  rank: 'Member',
                  selfStake: 450,
                  teamBusiness: 2100,
                  status: 'Active',
                  level: 4,
                  children: [
                    {
                      id: 'm-1-1-1-1-1',
                      name: 'Vikram Joshi',
                      wallet: '0xDemo...6d33',
                      rank: 'Member',
                      selfStake: 250,
                      teamBusiness: 250,
                      status: 'Active',
                      level: 5,
                      children: [],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'm-1-2',
          name: 'Karan Malhotra',
          wallet: '0xDemo...9e44',
          rank: 'R1 - Bronze',
          selfStake: 1850,
          teamBusiness: 14900,
          status: 'Active',
          level: 2,
          children: [],
        },
      ],
    },
    {
      id: 'm-2',
      name: 'Elena Rostova',
      wallet: '0xDemo...2c77',
      rank: 'R2 - Silver',
      selfStake: 3100,
      teamBusiness: 42800,
      status: 'Active',
      level: 1,
      leg: 'Other Legs',
      children: [
        {
          id: 'm-2-1',
          name: 'Marcus Chen',
          wallet: '0xDemo...5a10',
          rank: 'R1 - Bronze',
          selfStake: 1400,
          teamBusiness: 15300,
          status: 'Active',
          level: 2,
          children: [],
        },
        {
          id: 'm-2-2',
          name: 'Sofia Patel',
          wallet: '0xDemo...3f91',
          rank: 'Member',
          selfStake: 0,
          teamBusiness: 900,
          status: 'Inactive',
          level: 2,
          children: [],
        },
      ],
    },
    {
      id: 'm-3',
      name: 'Daniel Brooks',
      wallet: '0xDemo...0b82',
      rank: 'R1 - Bronze',
      selfStake: 1600,
      teamBusiness: 28750,
      status: 'Active',
      level: 1,
      leg: 'Other Legs',
      children: [
        {
          id: 'm-3-1',
          name: 'Zara Khan',
          wallet: '0xDemo...7d12',
          rank: 'Member',
          selfStake: 950,
          teamBusiness: 8100,
          status: 'Active',
          level: 2,
          children: [],
        },
      ],
    },
  ],
};

export const REFERRAL_MEMBERS = [
  { id: 'RF-01', name: 'Aarav Mehta', wallet: '0xDemo...4a18', joinDate: '2026-08-14', stakeUSDT: 2500, level: 1, status: 'Active' },
  { id: 'RF-02', name: 'Elena Rostova', wallet: '0xDemo...2c77', joinDate: '2026-08-19', stakeUSDT: 3100, level: 1, status: 'Active' },
  { id: 'RF-03', name: 'Daniel Brooks', wallet: '0xDemo...0b82', joinDate: '2026-09-02', stakeUSDT: 1600, level: 1, status: 'Active' },
  { id: 'RF-04', name: 'Priya Nair', wallet: '0xDemo...8c21', joinDate: '2026-09-12', stakeUSDT: 1200, level: 2, status: 'Active' },
  { id: 'RF-05', name: 'Karan Malhotra', wallet: '0xDemo...9e44', joinDate: '2026-09-21', stakeUSDT: 1850, level: 2, status: 'Active' },
  { id: 'RF-06', name: 'Marcus Chen', wallet: '0xDemo...5a10', joinDate: '2026-10-04', stakeUSDT: 1400, level: 2, status: 'Active' },
  { id: 'RF-07', name: 'Rohan Verma', wallet: '0xDemo...7f09', joinDate: '2026-10-15', stakeUSDT: 600, level: 3, status: 'Active' },
  { id: 'RF-08', name: 'Sofia Patel', wallet: '0xDemo...3f91', joinDate: '2026-10-28', stakeUSDT: 0, level: 2, status: 'Inactive' },
  { id: 'RF-09', name: 'Neha Kapoor', wallet: '0xDemo...1b55', joinDate: '2026-11-06', stakeUSDT: 450, level: 4, status: 'Active' },
  { id: 'RF-10', name: 'Vikram Joshi', wallet: '0xDemo...6d33', joinDate: '2026-11-18', stakeUSDT: 250, level: 5, status: 'Active' },
];

export const REFERRAL_INCOME_HISTORY = [
  { id: 'INC-901', date: '2026-11-27', member: 'Aarav Mehta', level: 'Level 1 (7.50%)', eligibleReward: 9.6, commission: 0.72, status: 'Credited (Demo)' },
  { id: 'INC-902', date: '2026-11-27', member: 'Elena Rostova', level: 'Level 1 (7.50%)', eligibleReward: 11.9, commission: 0.89, status: 'Credited (Demo)' },
  { id: 'INC-903', date: '2026-11-26', member: 'Priya Nair', level: 'Level 2 (5.50%)', eligibleReward: 4.6, commission: 0.25, status: 'Credited (Demo)' },
  { id: 'INC-904', date: '2026-11-26', member: 'Karan Malhotra', level: 'Level 2 (5.50%)', eligibleReward: 7.1, commission: 0.39, status: 'Credited (Demo)' },
  { id: 'INC-905', date: '2026-11-25', member: 'Rohan Verma', level: 'Level 3 (3.50%)', eligibleReward: 2.3, commission: 0.08, status: 'Credited (Demo)' },
  { id: 'INC-906', date: '2026-11-25', member: 'Neha Kapoor', level: 'Level 4 (1.50%)', eligibleReward: 1.72, commission: 0.03, status: 'Credited (Demo)' },
  { id: 'INC-907', date: '2026-11-24', member: 'Vikram Joshi', level: 'Level 5 (0.50%)', eligibleReward: 0.96, commission: 0.01, status: 'Credited (Demo)' },
];

export const LIQUIDITY_BANDS = [
  { band: '$0.25 (Floor)', aethx: 100_000, usdtBacking: 25_000, type: 'Base Paired Floor' },
  { band: '$0.26–$0.50', aethx: 1_200_000, usdtBacking: 420_000, type: 'Ascending Single-Sided' },
  { band: '$0.51–$1.00', aethx: 1_800_000, usdtBacking: 360_000, type: 'Ascending Single-Sided' },
  { band: '$1.01–$2.00', aethx: 2_100_000, usdtBacking: 185_000, type: 'Ascending Single-Sided' },
  { band: '$2.01–$3.50', aethx: 1_750_000, usdtBacking: 60_000, type: 'Ascending Single-Sided' },
  { band: '$3.51–$5.00', aethx: 1_450_000, usdtBacking: 25_000, type: 'Ascending Single-Sided' },
];

export const LIQUIDITY_TRANSACTIONS = [
  { id: 'LP-401', date: '2026-11-27 14:22', type: 'Auto Buy & Pair (70%)', usdtIn: 3500, aethxPaired: 14000, band: '$0.25–$0.50', txLabel: 'Demo Preview #LP401' },
  { id: 'LP-402', date: '2026-11-26 21:05', type: 'Sell Tax LP Reinforce (2%)', usdtIn: 840, aethxPaired: 3360, band: '$0.25–$0.50', txLabel: 'Demo Preview #LP402' },
  { id: 'LP-403', date: '2026-11-26 11:48', type: 'Auto Buy & Pair (70%)', usdtIn: 5250, aethxPaired: 21000, band: '$0.25–$0.50', txLabel: 'Demo Preview #LP403' },
  { id: 'LP-404', date: '2026-11-25 18:10', type: 'Base Floor Seed Allocation', usdtIn: 25000, aethxPaired: 100000, band: '$0.25 Floor', txLabel: 'Demo Preview #LP404' },
];

export const BURN_TREND_DATA = {
  '7D': [
    { date: 'Nov 21', buybackUSDT: 36000, burnedAETHX: 144000 },
    { date: 'Nov 22', buybackUSDT: 54000, burnedAETHX: 216000 },
    { date: 'Nov 23', buybackUSDT: 72500, burnedAETHX: 290000 },
    { date: 'Nov 24', buybackUSDT: 89000, burnedAETHX: 356000 },
    { date: 'Nov 25', buybackUSDT: 104200, burnedAETHX: 468000 },
    { date: 'Nov 26', buybackUSDT: 116800, burnedAETHX: 612000 },
    { date: 'Nov 27', buybackUSDT: 125430, burnedAETHX: 748560 },
  ],
  '30D': [
    { date: 'Wk 1', buybackUSDT: 24000, burnedAETHX: 112000 },
    { date: 'Wk 2', buybackUSDT: 58000, burnedAETHX: 295000 },
    { date: 'Wk 3', buybackUSDT: 94000, burnedAETHX: 520000 },
    { date: 'Wk 4', buybackUSDT: 125430, burnedAETHX: 748560 },
  ],
  '3M': [
    { date: 'Sep', buybackUSDT: 38000, burnedAETHX: 185000 },
    { date: 'Oct', buybackUSDT: 81000, burnedAETHX: 440000 },
    { date: 'Nov', buybackUSDT: 125430, burnedAETHX: 748560 },
  ],
};

export const BURN_HISTORY = [
  { id: 'BRN-881', date: '2026-11-27 13:12', source: '10% Deposit Auto-Burn', amountAETHX: 12500, usdtSpent: 3125, burnAddress: '0x000...dEaD', txLabel: 'Demo Preview #BRN881' },
  { id: 'BRN-880', date: '2026-11-27 11:47', source: '4% Sell-Tax Burn', amountAETHX: 8750, usdtSpent: null, burnAddress: '0x000...dEaD', txLabel: 'Demo Preview #BRN880' },
  { id: 'BRN-879', date: '2026-11-27 09:23', source: '10% Deposit Auto-Burn', amountAETHX: 15200, usdtSpent: 3800, burnAddress: '0x000...dEaD', txLabel: 'Demo Preview #BRN879' },
  { id: 'BRN-878', date: '2026-11-26 21:18', source: '10% Deposit Auto-Burn', amountAETHX: 10000, usdtSpent: 2500, burnAddress: '0x000...dEaD', txLabel: 'Demo Preview #BRN878' },
  { id: 'BRN-877', date: '2026-11-26 18:40', source: '4% Sell-Tax Burn', amountAETHX: 7500, usdtSpent: null, burnAddress: '0x000...dEaD', txLabel: 'Demo Preview #BRN877' },
];

export const EPOCH_HALVING_SCHEDULE = [
  { epoch: 1, days: 'Days 1–180', dailyEmission: 1750, totalEpochTokens: 315_000, status: 'Active (Demo)' },
  { epoch: 2, days: 'Days 181–360', dailyEmission: 875, totalEpochTokens: 157_500, status: 'Upcoming' },
  { epoch: 3, days: 'Days 361–540', dailyEmission: 437.5, totalEpochTokens: 78_750, status: 'Scheduled' },
  { epoch: 4, days: 'Days 541–720', dailyEmission: 218.75, totalEpochTokens: 39_375, status: 'Scheduled' },
];

export const REWARDS_CHART_DATA = [
  { date: 'Nov 01', staking: 112, referral: 64, leadership: 48 },
  { date: 'Nov 05', staking: 185, referral: 102, leadership: 78 },
  { date: 'Nov 10', staking: 278, referral: 146, leadership: 112 },
  { date: 'Nov 15', staking: 365, referral: 194, leadership: 155 },
  { date: 'Nov 20', staking: 472, referral: 238, leadership: 198 },
  { date: 'Nov 25', staking: 590, referral: 292, leadership: 252 },
  { date: 'Nov 27', staking: 685, referral: 345, leadership: 298 },
];

export const INITIAL_WITHDRAWALS = [
  {
    id: 'WD-309',
    date: '2026-11-27 10:15',
    source: 'Rank Rewards',
    requestedUSDT: 650,
    feeUSDT: 32.5,
    netWithdrawableUSDT: 432.25,
    activationWalletUSDT: 185.25,
    status: 'Cooling (24h)',
    coolingEndsAt: Date.now() + 18 * 60 * 60 * 1000 + 24 * 60 * 1000,
    txLabel: 'Queued (Demo Preview)',
  },
  {
    id: 'WD-304',
    date: '2026-11-24 16:40',
    source: 'Referral Commission',
    requestedUSDT: 320,
    feeUSDT: 6.4,
    netWithdrawableUSDT: 219.52,
    activationWalletUSDT: 94.08,
    status: 'Completed (Demo)',
    coolingEndsAt: null,
    txLabel: 'Demo Preview #WD304',
  },
  {
    id: 'WD-298',
    date: '2026-11-19 09:05',
    source: 'Staking Rewards',
    requestedUSDT: 180,
    feeUSDT: 0,
    netWithdrawableUSDT: 180,
    activationWalletUSDT: 0,
    status: 'Completed (Demo)',
    coolingEndsAt: null,
    txLabel: 'Demo Preview #WD298',
  },
];

export const LEADERBOARD_DATA = {
  Daily: [
    { rank: 1, name: 'AlphaMaster', wallet: '0xDemo...91a2', teamVolume: 758_420, directs: 1250, rankTier: 'R5 Diamond Sovereign', rewardShare: '12.5%', totalRewards: 48_920 },
    { rank: 2, name: 'CryptoKing', wallet: '0xDemo...44f8', teamVolume: 642_370, directs: 1120, rankTier: 'R4 Platinum', rewardShare: '11.0%', totalRewards: 41_210 },
    { rank: 3, name: 'DeFiLegend', wallet: '0xDemo...73c1', teamVolume: 598_210, directs: 1045, rankTier: 'R4 Platinum', rewardShare: '10.5%', totalRewards: 38_450 },
    { rank: 4, name: 'MoonRider', wallet: '0xDemo...19d4', teamVolume: 421_770, directs: 920, rankTier: 'R3 Gold', rewardShare: '8.5%', totalRewards: 29_140 },
    { rank: 5, name: 'Web3Guru', wallet: '0xDemo...62b7', teamVolume: 387_650, directs: 870, rankTier: 'R3 Gold', rewardShare: '7.5%', totalRewards: 26_380 },
    { rank: 6, name: 'StakePro', wallet: '0xDemo...85e0', teamVolume: 352_340, directs: 760, rankTier: 'R2 Silver', rewardShare: '6.5%', totalRewards: 21_950 },
    { rank: 7, name: 'YieldMaster', wallet: '0xDemo...31a9', teamVolume: 320_900, directs: 710, rankTier: 'R2 Silver', rewardShare: '6.0%', totalRewards: 19_420 },
    { rank: 8, name: 'BSCStar', wallet: '0xDemo...50c3', teamVolume: 298_750, directs: 650, rankTier: 'R1 Bronze', rewardShare: '5.5%', totalRewards: 16_810 },
    { rank: 9, name: 'DeFiPower', wallet: '0xDemo...27f5', teamVolume: 275_420, directs: 620, rankTier: 'R1 Bronze', rewardShare: '5.0%', totalRewards: 14_790 },
    { rank: 10, name: 'ChainBuilder', wallet: '0xDemo...68d2', teamVolume: 251_230, directs: 590, rankTier: 'R1 Bronze', rewardShare: '4.5%', totalRewards: 13_250 },
  ],
  Weekly: [
    { rank: 1, name: 'AlphaMaster', wallet: '0xDemo...91a2', teamVolume: 184_200, directs: 94, rankTier: 'R5 Diamond Sovereign', rewardShare: '12.5%', totalRewards: 11_420 },
    { rank: 2, name: 'DeFiLegend', wallet: '0xDemo...73c1', teamVolume: 162_500, directs: 81, rankTier: 'R4 Platinum', rewardShare: '11.0%', totalRewards: 9_850 },
    { rank: 3, name: 'CryptoKing', wallet: '0xDemo...44f8', teamVolume: 151_900, directs: 76, rankTier: 'R4 Platinum', rewardShare: '10.5%', totalRewards: 9_110 },
    { rank: 4, name: 'Web3Guru', wallet: '0xDemo...62b7', teamVolume: 118_300, directs: 63, rankTier: 'R3 Gold', rewardShare: '8.5%', totalRewards: 7_320 },
    { rank: 5, name: 'MoonRider', wallet: '0xDemo...19d4', teamVolume: 104_800, directs: 58, rankTier: 'R3 Gold', rewardShare: '7.5%', totalRewards: 6_490 },
  ],
  Monthly: [
    { rank: 1, name: 'AlphaMaster', wallet: '0xDemo...91a2', teamVolume: 492_000, directs: 380, rankTier: 'R5 Diamond Sovereign', rewardShare: '12.5%', totalRewards: 28_600 },
    { rank: 2, name: 'CryptoKing', wallet: '0xDemo...44f8', teamVolume: 438_500, directs: 325, rankTier: 'R4 Platinum', rewardShare: '11.0%', totalRewards: 24_180 },
    { rank: 3, name: 'DeFiLegend', wallet: '0xDemo...73c1', teamVolume: 401_100, directs: 298, rankTier: 'R4 Platinum', rewardShare: '10.5%', totalRewards: 21_940 },
    { rank: 4, name: 'MoonRider', wallet: '0xDemo...19d4', teamVolume: 288_400, directs: 214, rankTier: 'R3 Gold', rewardShare: '8.5%', totalRewards: 16_450 },
    { rank: 5, name: 'StakePro', wallet: '0xDemo...85e0', teamVolume: 245_700, directs: 189, rankTier: 'R2 Silver', rewardShare: '7.5%', totalRewards: 14_120 },
  ],
  'All Time': [
    { rank: 1, name: 'AlphaMaster', wallet: '0xDemo...91a2', teamVolume: 758_420, directs: 1250, rankTier: 'R5 Diamond Sovereign', rewardShare: '12.5%', totalRewards: 48_920 },
    { rank: 2, name: 'CryptoKing', wallet: '0xDemo...44f8', teamVolume: 642_370, directs: 1120, rankTier: 'R4 Platinum', rewardShare: '11.0%', totalRewards: 41_210 },
    { rank: 3, name: 'DeFiLegend', wallet: '0xDemo...73c1', teamVolume: 598_210, directs: 1045, rankTier: 'R4 Platinum', rewardShare: '10.5%', totalRewards: 38_450 },
    { rank: 4, name: 'MoonRider', wallet: '0xDemo...19d4', teamVolume: 421_770, directs: 920, rankTier: 'R3 Gold', rewardShare: '8.5%', totalRewards: 29_140 },
    { rank: 5, name: 'Web3Guru', wallet: '0xDemo...62b7', teamVolume: 387_650, directs: 870, rankTier: 'R3 Gold', rewardShare: '7.5%', totalRewards: 26_380 },
    { rank: 6, name: 'StakePro', wallet: '0xDemo...85e0', teamVolume: 352_340, directs: 760, rankTier: 'R2 Silver', rewardShare: '6.5%', totalRewards: 21_950 },
  ],
};

export const PROTOCOL_UPDATES = [
  {
    id: 'upd-1',
    title: 'PancakeSwap V3 Concentrated Liquidity Floor Architecture',
    summary: 'Base $0.2500 floor band pairs 100,000 $AETHX with $25,000 USDT while 8,300,000 $AETHX occupy ascending bands ($0.26–$5.00).',
    date: 'Spec v2.0',
    route: '/liquidity',
  },
  {
    id: 'upd-2',
    title: 'Automated 70/15/10/5 USDT Deposit Splitter',
    summary: '85% of every USDT staking deposit routes into market-buy liquidity pairing (70%) and permanent token burning (15%).',
    date: 'Active Design',
    route: '/staking',
  },
  {
    id: 'upd-3',
    title: 'Daily Level Halving Pool — Epoch 1 Schedule',
    summary: '1,260,000 $AETHX finite reward pool emitting 1,750 $AETHX/day in Epoch 1 with 180-day halving intervals.',
    date: 'Epoch 1',
    route: '/rewards',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    category: 'Getting Started',
    question: 'What is the fixed supply and initial liquidity floor design of $AETHX?',
    answer:
      'AETHERIS DEFI ($AETHX) has a strict fixed supply of 21,000,000 BEP-20 tokens on BNB Smart Chain with zero mint function. The intended initial liquidity architecture deploys 100,000 $AETHX paired with $25,000 USDT at the $0.2500 PancakeSwap V3 tick and 8,300,000 $AETHX in ascending single-sided bands from $0.2600 to $5.0000.',
  },
  {
    id: 'faq-2',
    category: 'Staking',
    question: 'How does the $500,000 Staking Rate Halving mechanism work?',
    answer:
      'Every time cumulative platform staking volume crosses a $500,000 USDT milestone, new deposit staking rates automatically reduce by 20% (New Rate = Previous Rate × 0.80). Existing active stakes permanently keep their locked entry rate until maturity.',
  },
  {
    id: 'faq-3',
    category: 'Staking',
    question: 'How do auto-compounding and holding bonuses increase staking returns?',
    answer:
      'When auto-compounding is enabled, daily earned rewards compound into your eligible staking balance at 00:00 UTC. Additionally, holding accrued rewards unclaimed for 90 consecutive days earns a +5% bonus, upgrading to +12% overall after 180 consecutive days.',
  },
  {
    id: 'faq-4',
    category: 'Referrals',
    question: 'How are the 5-level referral commissions calculated?',
    answer:
      'Referral commissions total 18.50% across 5 levels (L1: 7.50%, L2: 5.50%, L3: 3.50%, L4: 1.50%, L5: 0.50%) calculated strictly on eligible daily staking rewards — never on deposited principal. Unlocking each level requires meeting the active self-stake and active direct referral thresholds.',
  },
  {
    id: 'faq-5',
    category: 'Withdrawals',
    question: 'Why does a withdrawal trigger a 24-hour cooling period or Turbo Wallet split?',
    answer:
      'Withdrawals below $500 USDT (24h cumulative) process instantly, while requests of $500 USDT and above enter a 24-hour cooling window during which you may cancel. Referral and rank rewards incur a 2% / 5% incentive pool fee respectively, and the remainder splits 70% directly withdrawable and 30% into your Activation Wallet (for downline package activations only; self-activation is blocked).',
  },
  {
    id: 'faq-6',
    category: 'Security',
    question: 'Are smart contracts and audits live on BNB Smart Chain yet?',
    answer:
      'This interface is currently running in Demo Preview Mode with clearly labeled sample data while BNB Smart Chain smart contract deployment, PinkSale 2-year LP lock, and third-party security audits are pending completion. Live BscScan verification links will appear on the Security page once deployed.',
  },
];

export const INITIAL_TICKETS = [
  {
    id: 'TKT-2041',
    subject: 'Question about R4 Platinum 50:50 balanced volume rule',
    category: 'Leadership Ranks',
    priority: 'Normal',
    status: 'Answered',
    updatedAt: '2026-11-25 14:10',
  },
  {
    id: 'TKT-2034',
    subject: 'Confirming 180-day holding bonus eligibility with auto-compound',
    category: 'Staking & Rewards',
    priority: 'High',
    status: 'Resolved',
    updatedAt: '2026-11-21 09:45',
  },
];
