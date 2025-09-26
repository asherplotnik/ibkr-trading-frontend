import TradeLine from './TradeLine';
import TradesTotals from './TradesTotals';
import { TradesSectionProps } from '../types';

const TradesSection = ({ trades }: TradesSectionProps) => {
  const winningTrades = trades.filter(trade => trade.realizedPnL > 0);
  const losingTrades = trades.filter(trade => trade.realizedPnL < 0);

  return (
    <div className="trades-summary">
      <h3>Recent Trades</h3>
      <div className="trades-container">
        <TradesTotals winningTrades={winningTrades} losingTrades={losingTrades} />
        
        <div className="trades-split-container">
          <div className="trades-left">
            <div className="trades-section-header">
              <h4>PROFIT</h4>
            </div>
            <div className="trades-list">
              {winningTrades.map(trade => (
                <TradeLine key={trade._id} trade={trade} isWinning={true} />
              ))}
            </div>
          </div>
          
          <div className="trades-right">
            <div className="trades-section-header">
              <h4>LOSS</h4>
            </div>
            <div className="trades-list">
              {losingTrades.map(trade => (
                <TradeLine key={trade._id} trade={trade} isWinning={false} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradesSection;
