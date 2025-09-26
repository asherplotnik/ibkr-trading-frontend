import { useState } from 'react'
import { usePortfolioData } from './hooks/usePortfolioData'
import { 
  PortfolioHeader, 
  LoadingState, 
  ErrorState, 
  PositionsGrid, 
  TradesSection 
} from './components'
import './App.css'

function App() {
  const [useRealData, setUseRealData] = useState(false);
  const { positions, totalCash, totalValue, totalPnL, dayPnL, orders, trades, loading, error, refreshData } = usePortfolioData(useRealData);


  if (loading) {
    return <LoadingState />;
  }

  if (error && positions.length === 0) {
    return <ErrorState error={error} onRetry={refreshData} />;
  }

  if (positions.length === 0) {
    return <ErrorState error="No positions available" />;
  }

  return (
    <div className="app">
      <div className="card">
        <PortfolioHeader
          title="IBKR Trading Bot - Portfolio"
          useRealData={useRealData}
          onSelectDataSource={setUseRealData}
          onRefresh={refreshData}
        />
        
        {error && positions.length > 0 && (
          <div className="warning">
            <p>⚠️ {error}</p>
          </div>
        )}
        
        <PositionsGrid
          positions={positions}
          orders={orders}
          totalCash={totalCash}
        />

        {trades.length > 0 && <TradesSection trades={trades} />}
      </div>
    </div>
  )
}

export default App
