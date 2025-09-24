import { useState, useEffect } from 'react';
import { tradingBotAPI, type Position } from '../services/api';

export const usePortfolioData = (useRealData: boolean = false) => {
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      let positionsResponse;

      if (useRealData) {
        // Try real data first, fall back to demo if it fails
        try {
          positionsResponse = await tradingBotAPI.getRealPositions();
          if (!positionsResponse.success) {
            throw new Error(positionsResponse.error || 'Real API unavailable');
          }
        } catch (realError) {
          console.warn('Real API failed, falling back to demo data:', realError);
          setError(`Real API unavailable: ${realError instanceof Error ? realError.message : 'Unknown error'}. Showing demo data.`);
          
          // Fall back to demo data
          positionsResponse = await tradingBotAPI.getDemoPositions();
          if (!positionsResponse.success) {
            throw new Error(positionsResponse.error || 'Failed to fetch demo positions');
          }
        }
      } else {
        // Use demo data
        positionsResponse = await tradingBotAPI.getDemoPositions();
        if (!positionsResponse.success) {
          throw new Error(positionsResponse.error || 'Failed to fetch demo positions');
        }
      }

      setPositions(positionsResponse.data);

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
    loading,
    error,
    refreshData
  };
};
