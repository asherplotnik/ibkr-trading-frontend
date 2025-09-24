import { useState } from 'react'
import { usePortfolioData } from './hooks/usePortfolioData'
import './App.css'

function App() {
  const [useRealData, setUseRealData] = useState(false);
  const { positions, totalCash, totalValue, totalPnL, dayPnL, orders, trades, loading, error, refreshData } = usePortfolioData(useRealData);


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
                  return sum + (pos.marketValue || 0);
                }, 0);
                const totalInvested = positions.reduce((sum, pos) => {
                  return sum + (pos.totalCost || 0);
                }, 0);
                const totalPnl = totalCurrent - totalInvested;
                const percentage = totalInvested > 0 ? (totalPnl / totalInvested) * 100 : 0;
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
            {positions.map(position => {
              // Find stop loss order for this position
              const stopLossOrder = orders.find(order => 
                order.symbol === position.symbol && 
                order.side === 'SELL' && 
                order.orderType === 'STP' && 
                order.status === 'PENDING'
              );
              
              // Calculate stop loss proximity (only show warnings if position is at a loss)
              let stopLossClass = '';
              let stopLossText = '';
              
              if (stopLossOrder && position.unrealizedPnL < 0) {
                const stopPrice = stopLossOrder.stopPrice;
                const currentPrice = position.currentPrice;
                const distance = ((currentPrice - stopPrice) / currentPrice) * 100;
                
                if (currentPrice <= stopPrice) {
                  stopLossClass = 'stop-loss-critical';
                  stopLossText = `🚨 STOP LOSS TRIGGERED! Price: $${currentPrice.toFixed(2)} ≤ Stop: $${stopPrice.toFixed(2)}`;
                } else if (distance <= 3) {
                  stopLossClass = 'stop-loss-warning';
                  stopLossText = `Stop Loss at: $${stopPrice.toFixed(2)} (${Math.abs(distance).toFixed(1)}% away)`;
                } else {
                  stopLossText = `Stop Loss at: $${stopPrice.toFixed(2)} (${Math.abs(distance).toFixed(1)}% away)`;
                }
              } else if (stopLossOrder) {
                // Show stop loss info but no warning colors for profitable positions
                const stopPrice = stopLossOrder.stopPrice;
                stopLossText = `Stop Loss at: $${stopPrice.toFixed(2)} (protecting profits)`;
              }
              
              return (
                <div key={position.symbol} className={`position-card ${stopLossClass}`}>
                  <div className="symbol">{position.symbol}</div>
                  <div className="current-price">${position.currentPrice.toFixed(2)}</div>
                  <div className="buy-price">Avg: ${position.avgPrice.toFixed(2)}</div>
                  <div className="buy-date">Purchased: {new Date(position.entryTime).toLocaleDateString()}</div>
                  <div className={`pnl ${position.unrealizedPnL >= 0 ? 'positive' : 'negative'}`}>
                    {position.unrealizedPnL >= 0 ? '+' : ''}${position.unrealizedPnL.toFixed(2)} ({((position.unrealizedPnL / position.totalCost) * 100).toFixed(2)}%)
                  </div>
                  {stopLossText && (
                    <div className="stop-loss" style={{ 
                      fontSize: '11px', 
                      color: stopLossClass.includes('critical') ? '#ef4444' : stopLossClass.includes('warning') ? '#f59e0b' : '#a0aec0',
                      fontWeight: '600',
                      marginTop: '4px'
                    }}>
                      {stopLossText}
                    </div>
                  )}
                  <div className="size">{position.quantity} shares</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trades Section */}
        {trades.length > 0 && (
          <div className="trades-summary">
            <h3>Recent Trades</h3>
            {(() => {
              const winningTrades = trades.filter(trade => trade.realizedPnL > 0);
              const losingTrades = trades.filter(trade => trade.realizedPnL < 0);
              const totalWinnings = winningTrades.reduce((sum, trade) => sum + trade.realizedPnL, 0);
              const totalLosses = Math.abs(losingTrades.reduce((sum, trade) => sum + trade.realizedPnL, 0));
              const netBalance = totalWinnings - totalLosses;

              return (
                <div className="trades-container">
                  <div className="trades-totals">
                    <div className="total-winnings">
                      <span className="label">Total Winnings:</span>
                      <span className="value positive">+${totalWinnings.toFixed(2)}</span>
                    </div>
                    <div className="total-losses">
                      <span className="label">Total Losses:</span>
                      <span className="value negative">-${totalLosses.toFixed(2)}</span>
                    </div>
                    <div className="net-balance">
                      <span className="label">Net Balance:</span>
                      <span className={`value ${netBalance >= 0 ? 'positive' : 'negative'}`}>
                        {netBalance >= 0 ? '+' : ''}${netBalance.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="trades-split-container">
                    <div className="trades-left">
                      <div className="trades-section-header">
                        <h4>PROFIT</h4>
                      </div>
                      <div className="trades-list">
                        {winningTrades.map(trade => (
                          <div key={trade._id} className="trade-line winning">
                            <div className="trade-symbol">{trade.symbol}</div>
                            <div className="trade-details">
                              <span className="trade-prices">
                                ${trade.entryPrice.toFixed(2)} → ${trade.exitPrice.toFixed(2)}
                              </span>
                              <span className="trade-quantity">{trade.quantity} shares</span>
                            </div>
                            <div className="trade-pnl">
                              <span className="pnl-value positive">
                                +${trade.realizedPnL.toFixed(2)}
                              </span>
                              <span className="pnl-percent">
                                (+{trade.pnlPercent.toFixed(2)}%)
                              </span>
                            </div>
                            <div className="trade-time">
                              {new Date(trade.exitTime).toLocaleDateString()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    
                    <div className="trades-right">
                      <div className="trades-section-header">
                        <h4>LOSS</h4>
                      </div>
                      <div className="trades-list">
                        {losingTrades.map(trade => (
                          <div key={trade._id} className="trade-line losing">
                            <div className="trade-symbol">{trade.symbol}</div>
                            <div className="trade-details">
                              <span className="trade-prices">
                                ${trade.entryPrice.toFixed(2)} → ${trade.exitPrice.toFixed(2)}
                              </span>
                              <span className="trade-quantity">{trade.quantity} shares</span>
                            </div>
                            <div className="trade-pnl">
                              <span className="pnl-value negative">
                                ${trade.realizedPnL.toFixed(2)}
                              </span>
                              <span className="pnl-percent">
                                ({trade.pnlPercent.toFixed(2)}%)
                              </span>
                            </div>
                            <div className="trade-time">
                              {new Date(trade.exitTime).toLocaleDateString()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
