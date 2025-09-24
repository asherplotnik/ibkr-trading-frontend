import { useState, useEffect } from 'react';
import { tradingBotAPI, type Position, type DashboardData } from '../services/api';

export const usePortfolioData = (useRealData: boolean = false) => {
  const [positions, setPositions] = useState<Position[]>([]);
  const [totalCash, setTotalCash] = useState<number>(50000); // Default total cash
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      let dashboardResponse: { success: boolean; data: DashboardData; error?: string };

      if (useRealData) {
        // Try real data first, fall back to demo if it fails
        try {
          dashboardResponse = await tradingBotAPI.getRealPortfolioData();
          if (!dashboardResponse.success) {
            throw new Error(dashboardResponse.error || 'Real API unavailable');
          }
        } catch (realError) {
          console.warn('Real API failed, falling back to demo data:', realError);
          setError(`Real API unavailable: ${realError instanceof Error ? realError.message : 'Unknown error'}. Showing demo data.`);
          
          // Fall back to demo data
          dashboardResponse = await tradingBotAPI.getDashboardData();
          if (!dashboardResponse.success) {
            throw new Error(dashboardResponse.error || 'Failed to fetch demo dashboard data');
          }
        }
      } else {
        // Use demo data
        dashboardResponse = await tradingBotAPI.getDashboardData();
        if (!dashboardResponse.success) {
          throw new Error(dashboardResponse.error || 'Failed to fetch demo dashboard data');
        }
      }

      setPositions(dashboardResponse.data.positions);
      setTotalCash(dashboardResponse.data.portfolio.cash);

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
