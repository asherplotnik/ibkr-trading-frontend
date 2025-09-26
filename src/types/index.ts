export interface PositionCardProps {
  position: {
    _id: string;
    symbol: string;
    quantity: number;
    avgPrice: number;
    totalCost: number;
    entryTime: string;
    unrealizedPnL: number;
    currentPrice: number;
    marketValue: number;
  };
  stopLossOrder?: {
    stopPrice: number;
  } | null;
}

export interface TradeLineProps {
  trade: {
    _id: string;
    symbol: string;
    entryPrice: number;
    exitPrice: number;
    quantity: number;
    realizedPnL: number;
    pnlPercent: number;
    exitTime: string;
  };
  isWinning: boolean;
}

export interface TradesTotalsProps {
  winningTrades: Array<{ realizedPnL: number }>;
  losingTrades: Array<{ realizedPnL: number }>;
}

export interface TradesSectionProps {
  trades: Array<{
    _id: string;
    symbol: string;
    entryPrice: number;
    exitPrice: number;
    quantity: number;
    realizedPnL: number;
    pnlPercent: number;
    exitTime: string;
  }>;
}

export interface LoadingStateProps {
  message?: string;
}

export interface ErrorStateProps {
  error: string;
  onRetry?: () => void;
}
