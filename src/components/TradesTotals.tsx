import { TradesTotalsProps } from '../types';

const TradesTotals = ({ winningTrades, losingTrades }: TradesTotalsProps) => {
  const totalWinnings = winningTrades.reduce((sum, trade) => sum + trade.realizedPnL, 0);
  const totalLosses = Math.abs(losingTrades.reduce((sum, trade) => sum + trade.realizedPnL, 0));
  const netBalance = totalWinnings - totalLosses;

  return (
    <div className="trades-totals">
      <div className="total-winnings">
        <span className="label">Total Winnings:</span>
        <span className="value positive">+${totalWinnings.toFixed(2)}</span>
      </div>
      <div className="net-balance">
        <span className="label">Net Balance:</span>
        <span className={`value ${netBalance >= 0 ? 'positive' : 'negative'}`}>
          {netBalance >= 0 ? '+' : ''}${netBalance.toFixed(2)}
        </span>
      </div>
      <div className="total-losses">
        <span className="label">Total Losses:</span>
        <span className="value negative">-${totalLosses.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default TradesTotals;
