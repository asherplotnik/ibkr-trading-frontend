// API service for trading bot data
export interface Position {
  symbol: string;
  currentPrice: number;
  buyPrice: number;
  boughtAt: string; // ISO 8601 DateTime format (MongoDB style)
  quantity: number;
  unrealizedPnl: number;
  unrealizedPnlPercent: number;
}


export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

export interface PortfolioData {
  positions: Position[];
  totalCash: number;
  // Future fields can be added here
  // totalValue?: number;
  // lastUpdated?: string;
  // accountInfo?: any;
}

// Mock API endpoints for demo data
export class TradingBotAPI {
  private baseUrl: string;

  constructor(baseUrl: string = 'http://localhost:3001/api') {
    this.baseUrl = baseUrl;
  }

  // Get complete portfolio data (positions + cash + other data)
  async getPortfolioData(): Promise<ApiResponse<PortfolioData>> {
    try {
      // Demo portfolio data with positions, cash, and room for future data
      const mockPositions: Position[] = [
        {
          symbol: 'NVDA',
          currentPrice: 180,
          buyPrice: 150,
          boughtAt: '2024-01-15T09:30:00.000Z',
          quantity: 8,
          unrealizedPnl: 240,
          unrealizedPnlPercent: 20.0
        },
        {
          symbol: 'TSLA',
          currentPrice: 360,
          buyPrice: 300,
          boughtAt: '2024-01-16T10:15:00.000Z',
          quantity: 6,
          unrealizedPnl: 360,
          unrealizedPnlPercent: 20.0
        },
        {
          symbol: 'MSFT',
          currentPrice: 420,
          buyPrice: 400,
          boughtAt: '2024-01-14T14:45:00.000Z',
          quantity: 4,
          unrealizedPnl: 80,
          unrealizedPnlPercent: 5.0
        },
        {
          symbol: 'PLTR',
          currentPrice: 120,
          buyPrice: 100,
          boughtAt: '2024-01-13T11:20:00.000Z',
          quantity: 12,
          unrealizedPnl: 240,
          unrealizedPnlPercent: 20.0
        },
        {
          symbol: 'QQQ',
          currentPrice: 420,
          buyPrice: 400,
          boughtAt: '2024-01-15T13:10:00.000Z',
          quantity: 3,
          unrealizedPnl: 60,
          unrealizedPnlPercent: 5.0
        },
        {
          symbol: 'AAPL',
          currentPrice: 210,
          buyPrice: 175,
          boughtAt: '2024-01-16T08:45:00.000Z',
          quantity: 10,
          unrealizedPnl: 350,
          unrealizedPnlPercent: 20.0
        },
        {
          symbol: 'GOOGL',
          currentPrice: 150,
          buyPrice: 135,
          boughtAt: '2024-01-14T16:30:00.000Z',
          quantity: 5,
          unrealizedPnl: 75,
          unrealizedPnlPercent: 11.1
        },
        {
          symbol: 'AMZN',
          currentPrice: 165,
          buyPrice: 150,
          boughtAt: '2024-01-15T12:00:00.000Z',
          quantity: 7,
          unrealizedPnl: 105,
          unrealizedPnlPercent: 10.0
        },
        {
          symbol: 'META',
          currentPrice: 540,
          buyPrice: 460,
          boughtAt: '2024-01-16T15:20:00.000Z',
          quantity: 3,
          unrealizedPnl: 240,
          unrealizedPnlPercent: 17.4
        },
        {
          symbol: 'NFLX',
          currentPrice: 500,
          buyPrice: 470,
          boughtAt: '2024-01-13T10:05:00.000Z',
          quantity: 4,
          unrealizedPnl: 120,
          unrealizedPnlPercent: 6.4
        },
        {
          symbol: 'AMD',
          currentPrice: 135,
          buyPrice: 120,
          boughtAt: '2024-01-15T11:15:00.000Z',
          quantity: 15,
          unrealizedPnl: 225,
          unrealizedPnlPercent: 12.5
        },
        {
          symbol: 'INTC',
          currentPrice: 52,
          buyPrice: 48,
          boughtAt: '2024-01-14T13:25:00.000Z',
          quantity: 20,
          unrealizedPnl: 80,
          unrealizedPnlPercent: 8.3
        },
        {
          symbol: 'CRM',
          currentPrice: 300,
          buyPrice: 270,
          boughtAt: '2024-01-16T09:10:00.000Z',
          quantity: 6,
          unrealizedPnl: 180,
          unrealizedPnlPercent: 11.1
        },
        {
          symbol: 'ORCL',
          currentPrice: 130,
          buyPrice: 120,
          boughtAt: '2024-01-15T14:40:00.000Z',
          quantity: 8,
          unrealizedPnl: 80,
          unrealizedPnlPercent: 8.3
        },
        {
          symbol: 'ADBE',
          currentPrice: 600,
          buyPrice: 560,
          boughtAt: '2024-01-16T11:50:00.000Z',
          quantity: 2,
          unrealizedPnl: 80,
          unrealizedPnlPercent: 7.1
        },
        {
          symbol: 'PYPL',
          currentPrice: 75,
          buyPrice: 70,
          boughtAt: '2024-01-13T15:35:00.000Z',
          quantity: 25,
          unrealizedPnl: 125,
          unrealizedPnlPercent: 7.1
        },
        {
          symbol: 'UBER',
          currentPrice: 80,
          buyPrice: 72,
          boughtAt: '2024-01-14T12:50:00.000Z',
          quantity: 12,
          unrealizedPnl: 96,
          unrealizedPnlPercent: 11.1
        },
        {
          symbol: 'SPOT',
          currentPrice: 300,
          buyPrice: 270,
          boughtAt: '2024-01-15T10:25:00.000Z',
          quantity: 5,
          unrealizedPnl: 150,
          unrealizedPnlPercent: 11.1
        },
        {
          symbol: 'SQ',
          currentPrice: 95,
          buyPrice: 90,
          boughtAt: '2024-01-13T16:15:00.000Z',
          quantity: 18,
          unrealizedPnl: 90,
          unrealizedPnlPercent: 5.6
        },
        {
          symbol: 'ZM',
          currentPrice: 110,
          buyPrice: 100,
          boughtAt: '2024-01-14T14:05:00.000Z',
          quantity: 15,
          unrealizedPnl: 150,
          unrealizedPnlPercent: 10.0
        }
      ];

      const portfolioData: PortfolioData = {
        positions: mockPositions,
        totalCash: 50000
      };

      return {
        success: true,
        data: portfolioData
      };
    } catch (error) {
      return {
        success: false,
        data: { positions: [], totalCash: 0 },
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }


  // Get real portfolio data (for production)
  async getRealPortfolioData(): Promise<ApiResponse<PortfolioData>> {
    try {
      const response = await fetch(`${this.baseUrl}/portfolio`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch portfolio data');
      }

      return {
        success: true,
        data: {
          positions: data.positions || [],
          totalCash: data.totalCash || 0
        }
      };
    } catch (error) {
      return {
        success: false,
        data: { positions: [], totalCash: 0 },
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

}

// Export a default instance
export const tradingBotAPI = new TradingBotAPI();
