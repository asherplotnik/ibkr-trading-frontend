import { useState } from 'react'
import PortfolioChart from './components/PortfolioChart'
import { usePortfolioData } from './hooks/usePortfolioData'
import { clearColorCache, getAllCachedColors } from './utils/colorCache'
import './App.css'

function App() {
  const [useRealData, setUseRealData] = useState(false);
  const [colorKey, setColorKey] = useState(0);
  const { chartData, positions, loading, error, refreshData } = usePortfolioData(useRealData);

  const handleClearColorCache = () => {
    clearColorCache();
    // Force palette regeneration by changing colorKey
    setColorKey(prev => prev + 1);
  };

  const handleShowCachedColors = () => {
    const cached = getAllCachedColors();
    console.log('Cached colors:', cached);
    console.log('Current colorKey:', colorKey);
    alert(`Cached colors: ${JSON.stringify(cached, null, 2)}\nColorKey: ${colorKey}`);
  };

  if (loading) {
    return (
      <div className="app">
        <div className="card">
          <h1>IBKR Trading Bot - Portfolio Chart</h1>
          <div className="loading">Loading portfolio data...</div>
        </div>
      </div>
    );
  }

  if (error && !chartData) {
    return (
      <div className="app">
        <div className="card">
          <h1>IBKR Trading Bot - Portfolio Chart</h1>
          <div className="error">
            <p>Error loading data: {error}</p>
            <button onClick={refreshData}>Retry</button>
          </div>
        </div>
      </div>
    );
  }

  if (!chartData) {
    return (
      <div className="app">
        <div className="card">
          <h1>IBKR Trading Bot - Portfolio Chart</h1>
          <div className="error">No chart data available</div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="card">
        <div className="header">
          <h1>IBKR Trading Bot - Portfolio Chart</h1>
          <div className="controls">
            <button 
              className={`toggle ${!useRealData ? 'active' : ''}`}
              onClick={() => setUseRealData(false)}
            >
              Demo Data
            </button>
            <button 
              className={`toggle ${useRealData ? 'active' : ''}`}
              onClick={() => setUseRealData(true)}
            >
              Real Data
            </button>
            <button onClick={refreshData} className="refresh-btn">
              Refresh
            </button>
            <button onClick={handleShowCachedColors} className="debug-btn" title="Show cached colors in console">
              Show Colors
            </button>
            <button onClick={handleClearColorCache} className="debug-btn" title="Clear color cache and regenerate">
              Clear Colors
            </button>
          </div>
        </div>
        
        {error && chartData && (
          <div className="warning">
            <p>⚠️ {error}</p>
          </div>
        )}
        
        <PortfolioChart 
          time={chartData.time}
          series={chartData.series}
          buys={chartData.buys}
          colorKey={colorKey.toString()}
        />
        
        <div className="positions-summary">
          <h3>Current Positions</h3>
          <div className="positions-grid">
            {positions.map(position => (
              <div key={position.symbol} className="position-card">
                <div className="symbol">{position.symbol}</div>
                <div className="price">${position.currentPrice.toFixed(2)}</div>
                <div className={`pnl ${position.unrealizedPnl >= 0 ? 'positive' : 'negative'}`}>
                  {position.unrealizedPnl >= 0 ? '+' : ''}${position.unrealizedPnl.toFixed(2)} ({position.unrealizedPnlPercent.toFixed(2)}%)
                </div>
                <div className="size">{position.size} shares</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
