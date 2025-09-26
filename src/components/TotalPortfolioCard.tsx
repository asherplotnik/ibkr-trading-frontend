import { Position } from '../services/api';

interface TotalPortfolioCardProps {
  positions: Position[];
  totalCash: number;
}

const TotalPortfolioCard = ({ positions, totalCash }: TotalPortfolioCardProps) => {
  const totalCurrent = positions.reduce((sum, pos) => sum + (pos.marketValue || 0), 0);
  const totalInvested = positions.reduce((sum, pos) => sum + (pos.totalCost || 0), 0);
  const totalPnl = totalCurrent - totalInvested;
  const percentage = totalInvested > 0 ? (totalPnl / totalInvested) * 100 : 0;
  const availableCash = (totalCash || 0) - totalInvested;
  const pnlClasses = ['pnl', totalPnl >= 0 ? 'positive' : 'negative'].filter(Boolean).join(' ');
  const pnlPrefix = totalPnl >= 0 ? '+' : '';

  return (
    <div className="position-card total-card">
      <div className="symbol">TOTAL PORTFOLIO</div>
      <div className="current-value">{'$' + totalCurrent.toLocaleString()}</div>
      <div className="buy-value">{'Invested: $' + totalInvested.toLocaleString()}</div>
      <div className="buy-date">{'Positions: ' + positions.length + ' stocks'}</div>
      <div className={pnlClasses}>
        {pnlPrefix + '$' + totalPnl.toLocaleString() + ' (' + percentage.toFixed(2) + '%)'}
      </div>
      <div className="size">{'Cash Available: $' + availableCash.toLocaleString()}</div>
    </div>
  );
};

export default TotalPortfolioCard;
