import { ErrorStateProps } from '../types';

const ErrorState = ({ error, onRetry }: ErrorStateProps) => (
  <div className="app">
    <div className="card">
      <h1>IBKR Trading Bot - Portfolio</h1>
      <div className="error">
        <p>Error loading data: {error}</p>
        {onRetry && <button onClick={onRetry}>Retry</button>}
      </div>
    </div>
  </div>
);

export default ErrorState;
