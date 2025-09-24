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
      // For now, return mock data that matches our chart example
      const mockPositions: Position[] = [
        {
          symbol: 'AAPL',
          currentPrice: 163,
          buyPrice: 152,
          buyTime: 2,
          size: 10,
          unrealizedPnl: 110,
          unrealizedPnlPercent: 7.24
        },
        {
          symbol: 'MSFT',
          currentPrice: 308,
          buyPrice: 300,
          buyTime: 1,
          size: 5,
          unrealizedPnl: 40,
          unrealizedPnlPercent: 2.67
        },
        {
          symbol: 'TSLA',
          currentPrice: 745,
          buyPrice: 705,
          buyTime: 3,
          size: 2,
          unrealizedPnl: 80,
          unrealizedPnlPercent: 5.67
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
  async getPriceHistory(symbols: string[], timeRange: string = '10d'): Promise<ApiResponse<PriceData[]>> {
    try {
      // Mock price data that matches our chart example
      const mockPriceData: PriceData[] = symbols.map(symbol => {
        const basePrices = {
          AAPL: [150, 152, 151, 153, 155, 157, 160, 162, 161, 163],
          MSFT: [300, 302, 301, 299, 298, 300, 305, 307, 306, 308],
          TSLA: [700, 710, 705, 715, 720, 725, 730, 735, 740, 745]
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
