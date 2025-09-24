// API service for trading bot data
export interface Position {
  symbol: string;
  currentPrice: number;
  buyPrice: number;
  buyTime: number;
  buyDate: string;
  size: number;
  unrealizedPnl: number;
  unrealizedPnlPercent: number;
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
      // Demo positions with 20 stocks - all profitable (5-20% gains)
      const mockPositions: Position[] = [
        {
          symbol: 'NVDA',
          currentPrice: 180,
          buyPrice: 150,
          buyTime: 2,
          buyDate: '2024-01-15',
          size: 8,
          unrealizedPnl: 240,
          unrealizedPnlPercent: 20.0
        },
        {
          symbol: 'TSLA',
          currentPrice: 360,
          buyPrice: 300,
          buyTime: 1,
          buyDate: '2024-01-16',
          size: 6,
          unrealizedPnl: 360,
          unrealizedPnlPercent: 20.0
        },
        {
          symbol: 'MSFT',
          currentPrice: 420,
          buyPrice: 400,
          buyTime: 3,
          buyDate: '2024-01-14',
          size: 4,
          unrealizedPnl: 80,
          unrealizedPnlPercent: 5.0
        },
        {
          symbol: 'PLTR',
          currentPrice: 120,
          buyPrice: 100,
          buyTime: 4,
          buyDate: '2024-01-13',
          size: 12,
          unrealizedPnl: 240,
          unrealizedPnlPercent: 20.0
        },
        {
          symbol: 'QQQ',
          currentPrice: 420,
          buyPrice: 400,
          buyTime: 2,
          buyDate: '2024-01-15',
          size: 3,
          unrealizedPnl: 60,
          unrealizedPnlPercent: 5.0
        },
        {
          symbol: 'AAPL',
          currentPrice: 210,
          buyPrice: 175,
          buyTime: 1,
          buyDate: '2024-01-16',
          size: 10,
          unrealizedPnl: 350,
          unrealizedPnlPercent: 20.0
        },
        {
          symbol: 'GOOGL',
          currentPrice: 150,
          buyPrice: 135,
          buyTime: 3,
          buyDate: '2024-01-14',
          size: 5,
          unrealizedPnl: 75,
          unrealizedPnlPercent: 11.1
        },
        {
          symbol: 'AMZN',
          currentPrice: 165,
          buyPrice: 150,
          buyTime: 2,
          buyDate: '2024-01-15',
          size: 7,
          unrealizedPnl: 105,
          unrealizedPnlPercent: 10.0
        },
        {
          symbol: 'META',
          currentPrice: 540,
          buyPrice: 460,
          buyTime: 1,
          buyDate: '2024-01-16',
          size: 3,
          unrealizedPnl: 240,
          unrealizedPnlPercent: 17.4
        },
        {
          symbol: 'NFLX',
          currentPrice: 500,
          buyPrice: 470,
          buyTime: 4,
          buyDate: '2024-01-13',
          size: 4,
          unrealizedPnl: 120,
          unrealizedPnlPercent: 6.4
        },
        {
          symbol: 'AMD',
          currentPrice: 135,
          buyPrice: 120,
          buyTime: 2,
          buyDate: '2024-01-15',
          size: 15,
          unrealizedPnl: 225,
          unrealizedPnlPercent: 12.5
        },
        {
          symbol: 'INTC',
          currentPrice: 52,
          buyPrice: 48,
          buyTime: 3,
          buyDate: '2024-01-14',
          size: 20,
          unrealizedPnl: 80,
          unrealizedPnlPercent: 8.3
        },
        {
          symbol: 'CRM',
          currentPrice: 300,
          buyPrice: 270,
          buyTime: 1,
          buyDate: '2024-01-16',
          size: 6,
          unrealizedPnl: 180,
          unrealizedPnlPercent: 11.1
        },
        {
          symbol: 'ORCL',
          currentPrice: 130,
          buyPrice: 120,
          buyTime: 2,
          buyDate: '2024-01-15',
          size: 8,
          unrealizedPnl: 80,
          unrealizedPnlPercent: 8.3
        },
        {
          symbol: 'ADBE',
          currentPrice: 600,
          buyPrice: 560,
          buyTime: 1,
          buyDate: '2024-01-16',
          size: 2,
          unrealizedPnl: 80,
          unrealizedPnlPercent: 7.1
        },
        {
          symbol: 'PYPL',
          currentPrice: 75,
          buyPrice: 70,
          buyTime: 4,
          buyDate: '2024-01-13',
          size: 25,
          unrealizedPnl: 125,
          unrealizedPnlPercent: 7.1
        },
        {
          symbol: 'UBER',
          currentPrice: 80,
          buyPrice: 72,
          buyTime: 3,
          buyDate: '2024-01-14',
          size: 12,
          unrealizedPnl: 96,
          unrealizedPnlPercent: 11.1
        },
        {
          symbol: 'SPOT',
          currentPrice: 300,
          buyPrice: 270,
          buyTime: 2,
          buyDate: '2024-01-15',
          size: 5,
          unrealizedPnl: 150,
          unrealizedPnlPercent: 11.1
        },
        {
          symbol: 'SQ',
          currentPrice: 95,
          buyPrice: 90,
          buyTime: 4,
          buyDate: '2024-01-13',
          size: 18,
          unrealizedPnl: 90,
          unrealizedPnlPercent: 5.6
        },
        {
          symbol: 'ZM',
          currentPrice: 110,
          buyPrice: 100,
          buyTime: 3,
          buyDate: '2024-01-14',
          size: 15,
          unrealizedPnl: 150,
          unrealizedPnlPercent: 10.0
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

}

// Export a default instance
export const tradingBotAPI = new TradingBotAPI();
