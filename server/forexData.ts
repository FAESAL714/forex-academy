/**
 * Forex Data Integration Service
 * Provides real-time forex prices and market data
 */

interface ForexPrice {
  pair: string;
  bid: number;
  ask: number;
  spread: number;
  change: number;
  changePercent: number;
  timestamp: Date;
}

interface MarketData {
  pair: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

// Mock data - في الإنتاج سيتم الاتصال بـ API حقيقي
const mockForexPrices: Record<string, ForexPrice> = {
  "EUR/USD": {
    pair: "EUR/USD",
    bid: 1.0850,
    ask: 1.0852,
    spread: 0.0002,
    change: 0.0015,
    changePercent: 0.14,
    timestamp: new Date(),
  },
  "GBP/USD": {
    pair: "GBP/USD",
    bid: 1.2650,
    ask: 1.2652,
    spread: 0.0002,
    change: 0.0020,
    changePercent: 0.16,
    timestamp: new Date(),
  },
  "USD/JPY": {
    pair: "USD/JPY",
    bid: 149.50,
    ask: 149.52,
    spread: 0.02,
    change: -0.30,
    changePercent: -0.20,
    timestamp: new Date(),
  },
  "AUD/USD": {
    pair: "AUD/USD",
    bid: 0.6650,
    ask: 0.6652,
    spread: 0.0002,
    change: 0.0010,
    changePercent: 0.15,
    timestamp: new Date(),
  },
};

const mockMarketData: Record<string, MarketData> = {
  "EUR/USD": {
    pair: "EUR/USD",
    open: 1.0835,
    high: 1.0875,
    low: 1.0825,
    close: 1.0850,
    volume: 1500000,
  },
  "GBP/USD": {
    pair: "GBP/USD",
    open: 1.2630,
    high: 1.2680,
    low: 1.2620,
    close: 1.2650,
    volume: 1200000,
  },
};

/**
 * Get current forex prices
 */
export async function getForexPrices(pairs: string[]): Promise<ForexPrice[]> {
  return pairs
    .map((pair) => mockForexPrices[pair])
    .filter((price) => price !== undefined);
}

/**
 * Get specific pair price
 */
export async function getForexPrice(pair: string): Promise<ForexPrice | null> {
  return mockForexPrices[pair] || null;
}

/**
 * Get market data for a pair
 */
export async function getMarketData(pair: string): Promise<MarketData | null> {
  return mockMarketData[pair] || null;
}

/**
 * Simulate price movement
 */
export function simulatePriceMovement(
  currentPrice: number,
  volatility: number = 0.001
): number {
  const change = (Math.random() - 0.5) * volatility;
  return currentPrice + change;
}

/**
 * Calculate pip value
 */
export function calculatePipValue(
  pair: string,
  lotSize: number,
  accountCurrency: string = "USD"
): number {
  // Standard calculation: 1 pip = 0.0001 for most pairs
  const pipValue = 0.0001;
  const baseValue = pipValue * lotSize * 100000; // 100,000 units per lot

  // Adjust for different pairs
  if (pair.endsWith("JPY")) {
    return baseValue * 0.01; // JPY has different pip value
  }

  return baseValue;
}

/**
 * Calculate profit/loss
 */
export function calculateProfitLoss(
  entryPrice: number,
  exitPrice: number,
  lotSize: number,
  tradeType: "buy" | "sell",
  pair: string
): number {
  const pips = (exitPrice - entryPrice) / 0.0001;
  const direction = tradeType === "buy" ? 1 : -1;
  const pipValue = calculatePipValue(pair, lotSize);

  return pips * direction * pipValue;
}

/**
 * Get market session info
 */
export function getMarketSessionInfo(): {
  session: string;
  isOpen: boolean;
  nextSession: string;
} {
  const now = new Date();
  const hour = now.getUTCHours();
  const day = now.getUTCDay();

  // Check if it's weekend
  if (day === 0 || day === 6) {
    return {
      session: "Closed",
      isOpen: false,
      nextSession: "Asia",
    };
  }

  // Determine current session (UTC times)
  if (hour >= 22 || hour < 8) {
    return { session: "Asia", isOpen: true, nextSession: "Europe" };
  } else if (hour >= 8 && hour < 16) {
    return { session: "Europe", isOpen: true, nextSession: "US" };
  } else {
    return { session: "US", isOpen: true, nextSession: "Asia" };
  }
}

/**
 * Get trading statistics
 */
export function getTradingStats(trades: any[]): {
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  winRate: number;
  averageWin: number;
  averageLoss: number;
  profitFactor: number;
} {
  const totalTrades = trades.length;
  const winningTrades = trades.filter((t) => t.profitLoss > 0).length;
  const losingTrades = trades.filter((t) => t.profitLoss < 0).length;

  const totalWins = trades
    .filter((t) => t.profitLoss > 0)
    .reduce((sum, t) => sum + t.profitLoss, 0);
  const totalLosses = Math.abs(
    trades
      .filter((t) => t.profitLoss < 0)
      .reduce((sum, t) => sum + t.profitLoss, 0)
  );

  return {
    totalTrades,
    winningTrades,
    losingTrades,
    winRate: totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0,
    averageWin: winningTrades > 0 ? totalWins / winningTrades : 0,
    averageLoss: losingTrades > 0 ? totalLosses / losingTrades : 0,
    profitFactor: totalLosses > 0 ? totalWins / totalLosses : 0,
  };
}

export default {
  getForexPrices,
  getForexPrice,
  getMarketData,
  simulatePriceMovement,
  calculatePipValue,
  calculateProfitLoss,
  getMarketSessionInfo,
  getTradingStats,
};
