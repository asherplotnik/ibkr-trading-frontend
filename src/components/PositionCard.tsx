import { PositionCardProps } from '../types';

const PositionCard = ({ position, stopLossOrder }: PositionCardProps) => {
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
    <div className={`position-card ${stopLossClass}`}>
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
};

export default PositionCard;
