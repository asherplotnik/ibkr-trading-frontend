import { ReactNode } from 'react';

interface PortfolioStateProps {
  title: string;
  children: ReactNode;
}

const PortfolioState = ({ title, children }: PortfolioStateProps) => (
  <div className="app">
    <div className="card">
      <h1>{title}</h1>
      {children}
    </div>
  </div>
);

export default PortfolioState;
