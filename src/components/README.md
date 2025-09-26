# Components

This directory contains all the refactored React components for the IBKR Trading Bot frontend.

## Component Structure

### Core Components
- **`App.tsx`** - Main application component (now much cleaner)
- **`PortfolioHeader.tsx`** - Header with title and data source controls
- **`LoadingState.tsx`** - Loading state display
- **`ErrorState.tsx`** - Error state display with retry functionality

### Portfolio Components
- **`PositionsGrid.tsx`** - Container for all position-related components
- **`TotalPortfolioCard.tsx`** - Summary card showing total portfolio metrics
- **`PositionCard.tsx`** - Individual stock position card with stop loss logic

### Trades Components
- **`TradesSection.tsx`** - Main trades section container
- **`TradesTotals.tsx`** - Summary totals (winnings, losses, net balance)
- **`TradeLine.tsx`** - Individual trade display line

### Utility Components
- **`PortfolioState.tsx`** - Generic state wrapper component

## Benefits of Refactoring

1. **Separation of Concerns** - Each component has a single responsibility
2. **Reusability** - Components can be easily reused or modified
3. **Maintainability** - Easier to debug and update individual components
4. **Testability** - Each component can be tested in isolation
5. **Readability** - Main App.tsx is now much cleaner and easier to understand

## Type Safety

All components use TypeScript interfaces defined in `src/types/index.ts` for proper type checking and IntelliSense support.
