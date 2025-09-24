// API service for trading bot data
export interface Position {
  symbol: string;
  currentPrice: number;
  buyPrice: number;
  buyTime: number;
  size: number;
  unrealizedPnl: number;
  unrealizedPnlPercent: number;
}

export interface PriceData {
  symbol: string;
  prices: number[];
  timestamps: number[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

// Mock API endpoints for demo data
export class TradingBotAPI {
  private baseUrl: string;

  constructor(baseUrl: string = 'http://localhost:3001/api') {
    this.baseUrl = baseUrl;
  }

  // Get demo positions
  async getDemoPositions(): Promise<ApiResponse<Position[]>> {
    try {
      // Demo positions with the specified buy prices
      const mockPositions: Position[] = [
        {
          symbol: 'NVDA',
          currentPrice: 165,
          buyPrice: 150,
          buyTime: 2,
          size: 8,
          unrealizedPnl: 120,
          unrealizedPnlPercent: 8.0
        },
        {
          symbol: 'TSLA',
          currentPrice: 315,
          buyPrice: 300,
          buyTime: 1,
          size: 6,
          unrealizedPnl: 90,
          unrealizedPnlPercent: 5.0
        },
        {
          symbol: 'MSFT',
          currentPrice: 420,
          buyPrice: 400,
          buyTime: 3,
          size: 4,
          unrealizedPnl: 80,
          unrealizedPnlPercent: 5.0
        },
        {
          symbol: 'PLTR',
          currentPrice: 95,
          buyPrice: 100,
          buyTime: 4,
          size: 12,
          unrealizedPnl: -60,
          unrealizedPnlPercent: -5.0
        },
        {
          symbol: 'QQQ',
          currentPrice: 415,
          buyPrice: 400,
          buyTime: 2,
          size: 3,
          unrealizedPnl: 45,
          unrealizedPnlPercent: 3.75
        }
      ];

      return {
        success: true,
        data: mockPositions
      };
    } catch (error) {
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  // Get price history for symbols
  async getPriceHistory(symbols: string[], _timeRange: string = '10d'): Promise<ApiResponse<PriceData[]>> {
    try {
      // Mock price data for the new symbols with realistic movements
      const mockPriceData: PriceData[] = symbols.map(symbol => {
        const basePrices = {
          NVDA: [145, 148, 150, 152, 155, 158, 160, 162, 163, 165],
          TSLA: [295, 298, 300, 302, 305, 308, 310, 312, 314, 315],
          MSFT: [395, 398, 400, 402, 405, 408, 410, 412, 414, 420],
          PLTR: [105, 103, 100, 98, 96, 94, 95, 97, 96, 95],
          QQQ: [395, 398, 400, 402, 405, 408, 410, 412, 414, 415]
        };

        return {
          symbol,
          prices: basePrices[symbol as keyof typeof basePrices] || [],
          timestamps: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
        };
      });

      return {
        success: true,
        data: mockPriceData
      };
    } catch (error) {
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  // Get real positions (for production)
  async getRealPositions(): Promise<ApiResponse<Position[]>> {
    try {
      const response = await fetch(`${this.baseUrl}/positions`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch positions');
      }

      return {
        success: true,
        data: data.positions || []
      };
    } catch (error) {
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  // Get real price history (for production)
  async getRealPriceHistory(symbols: string[], timeRange: string = '10d'): Promise<ApiResponse<PriceData[]>> {
    try {
      const response = await fetch(`${this.baseUrl}/price-history`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ symbols, timeRange })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch price history');
      }

      return {
        success: true,
        data: data.priceData || []
      };
    } catch (error) {
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
}

// Export a default instance
export const tradingBotAPI = new TradingBotAPI();
