// API service for trading bot data
export interface Position {
  _id: string;
  symbol: string;
  quantity: number;
  avgPrice: number;
  totalCost: number;
  entryTime: string;
  entryExecutionId: string;
  strategy: string;
  unrealizedPnL: number;
  lastUpdated: string;
  currentPrice: number;
  marketValue: number;
  lastComputedStopPrice: number;
  stopLossState: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

export interface Order {
  _id: string;
  orderId: string;
  symbol: string;
  side: string;
  quantity: number;
  orderType: string;
  price: number;
  stopPrice: number;
  status: string;
  strategy: string;
  timestamp: string;
  currentMarketPrice: number;
}

export interface Portfolio {
  _id: string;
  cash: number;
  totalValue: number;
  dayPnL: number;
  totalPnL: number;
  positions: any[];
  lastUpdated: string;
  positionsValue: number;
}

export interface DashboardSummary {
  totalPositions: number;
  totalOrders: number;
  portfolioValue: number;
  cash: number;
  dayPnL: number;
  totalPnL: number;
}

export interface Trade {
  _id: string;
  tradeId: string;
  symbol: string;
  strategy: string;
  entryTime: string;
  exitTime: string;
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  realizedPnL: number;
  pnlPercent: number;
  duration: number;
  entryExecutionId: string;
  exitExecutionId: string;
}

export interface DashboardData {
  portfolio: Portfolio;
  positions: Position[];
  orders: Order[];
  timestamp: string;
  summary: DashboardSummary;
}

// Mock API endpoints for demo data
export class TradingBotAPI {
  private baseUrl: string;

  constructor(baseUrl: string = 'http://localhost:3000/api') {
    this.baseUrl = baseUrl;
  }

  // Get complete dashboard data (positions + cash + orders + portfolio info)
  async getDashboardData(): Promise<ApiResponse<DashboardData>> {
    try {
      // Call the real API endpoint
      const response = await fetch(`${this.baseUrl}/demo/dashboard`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch dashboard data');
      }

      return {
        success: true,
        data: data.data
      };
    } catch (error) {
      return {
        success: false,
        data: {
          portfolio: {
            _id: '',
            cash: 0,
            totalValue: 0,
            dayPnL: 0,
            totalPnL: 0,
            positions: [],
            lastUpdated: new Date().toISOString(),
            positionsValue: 0
          },
          positions: [],
          orders: [],
          timestamp: new Date().toISOString(),
          summary: {
            totalPositions: 0,
            totalOrders: 0,
            portfolioValue: 0,
            cash: 0,
            dayPnL: 0,
            totalPnL: 0
          }
        },
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  // Get trades data
  async getTradesData(): Promise<ApiResponse<Trade[]>> {
    try {
      const response = await fetch(`${this.baseUrl}/demo/trades`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch trades data');
      }

      return {
        success: true,
        data: data.data
      };
    } catch (error) {
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  // Get real portfolio data (for production)
  async getRealPortfolioData(): Promise<ApiResponse<DashboardData>> {
    try {
      const response = await fetch(`${this.baseUrl}/portfolio`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch portfolio data');
      }

      return {
        success: true,
        data: data.data
      };
    } catch (error) {
      return {
        success: false,
        data: {
          portfolio: {
            _id: '',
            cash: 0,
            totalValue: 0,
            dayPnL: 0,
            totalPnL: 0,
            positions: [],
            lastUpdated: new Date().toISOString(),
            positionsValue: 0
          },
          positions: [],
          orders: [],
          timestamp: new Date().toISOString(),
          summary: {
            totalPositions: 0,
            totalOrders: 0,
            portfolioValue: 0,
            cash: 0,
            dayPnL: 0,
            totalPnL: 0
          }
        },
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
}

// Export a default instance
export const tradingBotAPI = new TradingBotAPI();