import { useState } from 'react'
import { usePortfolioData } from './hooks/usePortfolioData'
import './App.css'

function App() {
  const [useRealData, setUseRealData] = useState(false);
  const { positions, totalCash, loading, error, refreshData } = usePortfolioData(useRealData);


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
              {(() => {
                const totalCurrent = positions.reduce((sum, pos) => {
                  const value = (pos.currentPrice || 0) * (pos.quantity || 0);
                  return sum + (isNaN(value) ? 0 : value);
                }, 0);
                const totalInvested = positions.reduce((sum, pos) => {
                  const value = (pos.buyPrice || 0) * (pos.quantity || 0);
                  return sum + (isNaN(value) ? 0 : value);
                }, 0);
                const totalPnl = totalCurrent - totalInvested;
                const percentage = totalInvested > 0 ? ((totalCurrent - totalInvested) / totalInvested) * 100 : 0;
                const availableCash = (totalCash || 0) - totalInvested;
                
                return (
                  <>
                    <div className="current-value">${totalCurrent.toLocaleString()}</div>
                    <div className="buy-value">Invested: ${totalInvested.toLocaleString()}</div>
                    <div className="buy-date">Positions: {positions.length} stocks</div>
                    <div className={`pnl ${totalPnl >= 0 ? 'positive' : 'negative'}`}>
                      {totalPnl >= 0 ? '+' : ''}${totalPnl.toLocaleString()} ({percentage.toFixed(2)}%)
                    </div>
                    <div className="size">Cash Available: ${availableCash.toLocaleString()}</div>
                  </>
                );
              })()}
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
                <div className="size">{position.quantity} shares</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
