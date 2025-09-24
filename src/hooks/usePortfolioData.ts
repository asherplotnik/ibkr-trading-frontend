import { useState, useEffect } from 'react';
import { tradingBotAPI, type Position, type PortfolioData } from '../services/api';

export const usePortfolioData = (useRealData: boolean = false) => {
  const [positions, setPositions] = useState<Position[]>([]);
  const [totalCash, setTotalCash] = useState<number>(50000); // Default total cash
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      let portfolioResponse: { success: boolean; data: PortfolioData; error?: string };

      if (useRealData) {
        // Try real data first, fall back to demo if it fails
        try {
          portfolioResponse = await tradingBotAPI.getRealPortfolioData();
          if (!portfolioResponse.success) {
            throw new Error(portfolioResponse.error || 'Real API unavailable');
          }
        } catch (realError) {
          console.warn('Real API failed, falling back to demo data:', realError);
          setError(`Real API unavailable: ${realError instanceof Error ? realError.message : 'Unknown error'}. Showing demo data.`);
          
          // Fall back to demo data
          portfolioResponse = await tradingBotAPI.getPortfolioData();
          if (!portfolioResponse.success) {
            throw new Error(portfolioResponse.error || 'Failed to fetch demo portfolio data');
          }
        }
      } else {
        // Use demo data
        portfolioResponse = await tradingBotAPI.getPortfolioData();
        if (!portfolioResponse.success) {
          throw new Error(portfolioResponse.error || 'Failed to fetch demo portfolio data');
        }
      }

      setPositions(portfolioResponse.data.positions);
      setTotalCash(portfolioResponse.data.totalCash);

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
    positions,
    totalCash,
    loading,
    error,
    refreshData
  };
};
