import { useState, useEffect } from 'react';
import { tradingBotAPI, Position, PriceData } from '../services/api';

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

      // Fetch positions
      const positionsResponse = useRealData 
        ? await tradingBotAPI.getRealPositions()
        : await tradingBotAPI.getDemoPositions();

      if (!positionsResponse.success) {
        throw new Error(positionsResponse.error || 'Failed to fetch positions');
      }

      setPositions(positionsResponse.data);

      // Extract symbols and fetch price history
      const symbols = positionsResponse.data.map(pos => pos.symbol);
      const priceResponse = useRealData
        ? await tradingBotAPI.getRealPriceHistory(symbols)
        : await tradingBotAPI.getPriceHistory(symbols);

      if (!priceResponse.success) {
        throw new Error(priceResponse.error || 'Failed to fetch price history');
      }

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
