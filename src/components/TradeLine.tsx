import { TradeLineProps } from '../types';

const TradeLine = ({ trade, isWinning }: TradeLineProps) => {
  const pnlValue = isWinning ? `+$${trade.realizedPnL.toFixed(2)}` : `$${trade.realizedPnL.toFixed(2)}`;
  const pnlPercent = isWinning ? `(+${trade.pnlPercent.toFixed(2)}%)` : `(${trade.pnlPercent.toFixed(2)}%)`;
  const pnlClass = isWinning ? 'positive' : 'negative';

  return (
    <div className={`trade-line ${isWinning ? 'winning' : 'losing'}`}>
      <div className="trade-symbol">{trade.symbol}</div>
      <div className="trade-details">
        <span className="trade-prices">
          ${trade.entryPrice.toFixed(2)} → ${trade.exitPrice.toFixed(2)}
        </span>
        <span className="trade-quantity">{trade.quantity} shares</span>
      </div>
      <div className="trade-pnl">
        <span className={`pnl-value ${pnlClass}`}>
          {pnlValue}
        </span>
        <span className="pnl-percent">
          {pnlPercent}
        </span>
      </div>
      <div className="trade-time">
        {new Date(trade.exitTime).toLocaleDateString()}
      </div>
    </div>
  );
};

export default TradeLine;
