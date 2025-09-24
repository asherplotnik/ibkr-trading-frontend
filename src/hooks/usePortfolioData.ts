import { useState, useEffect } from 'react';
import { tradingBotAPI, type Position, type PriceData } from '../services/api';

export interface ChartData {
  time: number[];
  series: { [symbol: string]: number[] };
  buys: { [symbol: string]: { t: number; price: number; size: number } };
}

export const usePortfolioData = (useRealData: boolean = false) => {
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      let positionsResponse;
      let priceResponse;

      if (useRealData) {
        // Try real data first, fall back to demo if it fails
        try {
          positionsResponse = await tradingBotAPI.getRealPositions();
          if (!positionsResponse.success) {
            throw new Error(positionsResponse.error || 'Real API unavailable');
          }
          
          const symbols = positionsResponse.data.map(pos => pos.symbol);
          priceResponse = await tradingBotAPI.getRealPriceHistory(symbols);
          if (!priceResponse.success) {
            throw new Error(priceResponse.error || 'Real price data unavailable');
          }
        } catch (realError) {
          console.warn('Real API failed, falling back to demo data:', realError);
          setError(`Real API unavailable: ${realError instanceof Error ? realError.message : 'Unknown error'}. Showing demo data.`);
          
          // Fall back to demo data
          positionsResponse = await tradingBotAPI.getDemoPositions();
          if (!positionsResponse.success) {
            throw new Error(positionsResponse.error || 'Failed to fetch demo positions');
          }
          
          const symbols = positionsResponse.data.map(pos => pos.symbol);
          priceResponse = await tradingBotAPI.getPriceHistory(symbols);
          if (!priceResponse.success) {
            throw new Error(priceResponse.error || 'Failed to fetch demo price history');
          }
        }
      } else {
        // Use demo data
        positionsResponse = await tradingBotAPI.getDemoPositions();
        if (!positionsResponse.success) {
          throw new Error(positionsResponse.error || 'Failed to fetch demo positions');
        }

        const symbols = positionsResponse.data.map(pos => pos.symbol);
        priceResponse = await tradingBotAPI.getPriceHistory(symbols);
        if (!priceResponse.success) {
          throw new Error(priceResponse.error || 'Failed to fetch demo price history');
        }
      }

      setPositions(positionsResponse.data);

      // Transform data for chart
      const time = priceResponse.data[0]?.timestamps || [];
      const series: { [symbol: string]: number[] } = {};
      const buys: { [symbol: string]: { t: number; price: number; size: number } } = {};

      // Build series data
      priceResponse.data.forEach((priceData: PriceData) => {
        series[priceData.symbol] = priceData.prices;
      });

      // Build buy data from positions
      positionsResponse.data.forEach((position: Position) => {
        buys[position.symbol] = {
          t: position.buyTime,
          price: position.buyPrice,
          size: position.size
        };
      });

      setChartData({
        time,
        series,
        buys
      });

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [useRealData]);

  const refreshData = () => {
    fetchData();
  };

  return {
    chartData,
    positions,
    loading,
    error,
    refreshData
  };
};
