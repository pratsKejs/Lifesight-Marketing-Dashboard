/**
 * TotalsBar Component
 * 
 * Displays aggregated marketing metrics in a visually appealing bar.
 * Shows total spend, conversions, clicks, impressions, and CTR.
 * 
 * Uses computed totals from MarketingContext which are automatically
 * recalculated when filters change.
 */

import React from 'react';
import { useMarketing } from '../context/MarketingContext';
import '../styles/components.css';

const TotalsBar = React.memo(() => {
  const { computedTotals } = useMarketing();

  /**
   * Format number with 2 decimal places
   * Used for currency values like spend
   */
  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(num);
  };

  /**
   * Format large number without decimals
   * Used for counts like impressions, conversions, clicks
   */
  const formatLargeNumber = (num) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  return (
    <div className="totals-bar">
      {/* Total Spend */}
      <div className="total-item">
        <span className="total-label">Total Spend:</span>
        <span className="total-value">${formatNumber(computedTotals.totalSpend)}</span>
      </div>

      {/* Total Conversions */}
      <div className="total-item">
        <span className="total-label">Total Conversions:</span>
        <span className="total-value">{formatLargeNumber(computedTotals.totalConversions)}</span>
      </div>

      {/* Total Clicks */}
      <div className="total-item">
        <span className="total-label">Total Clicks:</span>
        <span className="total-value">{formatLargeNumber(computedTotals.totalClicks)}</span>
      </div>

      {/* Total Impressions */}
      <div className="total-item">
        <span className="total-label">Total Impressions:</span>
        <span className="total-value">{formatLargeNumber(computedTotals.totalImpressions)}</span>
      </div>

      {/* Click-Through Rate (CTR) */}
      <div className="total-item">
        <span className="total-label">CTR:</span>
        <span className="total-value">{computedTotals.ctr}%</span>
      </div>
    </div>
  );
});

TotalsBar.displayName = 'TotalsBar';

export default TotalsBar;
