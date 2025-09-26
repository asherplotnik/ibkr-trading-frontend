import { Position, Order } from '../services/api';
import TotalPortfolioCard from './TotalPortfolioCard';
import PositionCard from './PositionCard';

interface PositionsGridProps {
  positions: Position[];
  orders: Order[];
  totalCash: number;
}

const PositionsGrid = ({ positions, orders, totalCash }: PositionsGridProps) => {
  return (
    <div className="positions-summary">
      <h3>Current Positions</h3>
      <div className="positions-grid">
        <TotalPortfolioCard positions={positions} totalCash={totalCash} />
        
        {positions.map(position => {
          const stopLossOrder = orders.find(order => 
            order.symbol === position.symbol && 
            order.side === 'SELL' && 
            order.orderType === 'STP' && 
            order.status === 'PENDING'
          );
          
          return (
            <PositionCard
              key={position.symbol}
              position={position}
              stopLossOrder={stopLossOrder ? { stopPrice: stopLossOrder.stopPrice } : null}
            />
          );
        })}
      </div>
    </div>
  );
};

export default PositionsGrid;
