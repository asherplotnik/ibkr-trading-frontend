interface PortfolioHeaderProps {
  title: string;
  useRealData: boolean;
  onSelectDataSource: (useReal: boolean) => void;
  onRefresh: () => void;
}

const PortfolioHeader = ({ title, useRealData, onSelectDataSource, onRefresh }: PortfolioHeaderProps) => {
  const demoClasses = ['toggle', !useRealData ? 'active' : ''].filter(Boolean).join(' ');
  const realClasses = ['toggle', useRealData ? 'active' : ''].filter(Boolean).join(' ');

  return (
    <div className="header">
      <h1>{title}</h1>
      <div className="controls">
        <button
          className={demoClasses}
          onClick={() => onSelectDataSource(false)}
        >
          Demo Data
        </button>
        <button
          className={realClasses}
          onClick={() => onSelectDataSource(true)}
        >
          Real Data
        </button>
        <button onClick={onRefresh} className="refresh-btn">
          Refresh
        </button>
      </div>
    </div>
  );
};

export default PortfolioHeader;
