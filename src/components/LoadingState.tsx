import { LoadingStateProps } from '../types';

const LoadingState = ({ message = 'Loading portfolio data...' }: LoadingStateProps) => (
  <div className="app">
    <div className="card">
      <h1>IBKR Trading Bot - Portfolio</h1>
      <div className="loading">{message}</div>
    </div>
  </div>
);

export default LoadingState;
