import { useState } from 'react'
import { usePortfolioData } from './hooks/usePortfolioData'
import './App.css'

function App() {
  const [useRealData, setUseRealData] = useState(false);
  const { positions, loading, error, refreshData } = usePortfolioData(useRealData);


  if (loading) {
    return (
      <div className="app">
        <div className="card">
          <h1>IBKR Trading Bot - Portfolio</h1>
          <div className="loading">Loading portfolio data...</div>
        </div>
      </div>
    );
  }

  if (error && positions.length === 0) {
    return (
      <div className="app">
        <div className="card">
          <h1>IBKR Trading Bot - Portfolio</h1>
          <div className="error">
            <p>Error loading data: {error}</p>
            <button onClick={refreshData}>Retry</button>
          </div>
        </div>
      </div>
    );
  }

  if (positions.length === 0) {
    return (
      <div className="app">
        <div className="card">
          <h1>IBKR Trading Bot - Portfolio</h1>
          <div className="error">No positions available</div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="card">
        <div className="header">
          <h1>IBKR Trading Bot - Portfolio</h1>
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
          </div>
        </div>
        
        {error && positions.length > 0 && (
          <div className="warning">
            <p>⚠️ {error}</p>
          </div>
        )}
        
        <div className="positions-summary">
          <h3>Current Positions</h3>
          <div className="positions-grid">
            {/* Total Portfolio Card */}
            <div className="position-card total-card">
              <div className="symbol">TOTAL PORTFOLIO</div>
              <div className="current-value">${positions.reduce((sum, pos) => sum + (pos.currentPrice * pos.size), 0).toLocaleString()}</div>
              <div className="buy-value">Invested: ${positions.reduce((sum, pos) => sum + (pos.buyPrice * pos.size), 0).toLocaleString()}</div>
              <div className="buy-date">Positions: {positions.length} stocks</div>
              <div className={`pnl ${positions.reduce((sum, pos) => sum + pos.unrealizedPnl, 0) >= 0 ? 'positive' : 'negative'}`}>
                {positions.reduce((sum, pos) => sum + pos.unrealizedPnl, 0) >= 0 ? '+' : ''}${positions.reduce((sum, pos) => sum + pos.unrealizedPnl, 0).toLocaleString()} ({((positions.reduce((sum, pos) => sum + pos.unrealizedPnl, 0) / positions.reduce((sum, pos) => sum + (pos.buyPrice * pos.size), 0)) * 100).toFixed(2)}%)
              </div>
              <div className="size">Cash Available: $10,000</div>
            </div>
            
            {/* Individual Stock Cards */}
            {positions.map(position => (
              <div key={position.symbol} className="position-card">
                <div className="symbol">{position.symbol}</div>
                <div className="current-price">${position.currentPrice.toFixed(2)}</div>
                <div className="buy-price">Buy: ${position.buyPrice.toFixed(2)}</div>
                <div className="buy-date">Purchased: {new Date(position.boughtAt).toLocaleDateString()}</div>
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
