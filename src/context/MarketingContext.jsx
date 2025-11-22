/**
 * Marketing Context Provider
 * 
 * This context provides global state management for marketing data including:
 * - Data filtering and sorting
 * - Grouped data organization
 * - Computed totals and metrics
 * - Expanded/collapsed regions state
 * 
 * All components can access this context using the useMarketing hook.
 */

import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { marketingData } from '../marketingData';

// Create the context
const MarketingContext = createContext();

/**
 * Custom hook to access marketing context
 * @throws {Error} If used outside MarketingProvider
 */
export const useMarketing = () => {
  const context = useContext(MarketingContext);
  if (!context) {
    throw new Error('useMarketing must be used within MarketingProvider');
  }
  return context;
};

/**
 * MarketingProvider Component
 * 
 * Provides marketing data and state management to all child components.
 * Handles filtering, sorting, grouping, and computed metrics.
 */
export const MarketingProvider = ({ children }) => {
  // State: Filter values for region and channel
  const [filters, setFilters] = useState({
    region: '',
    channel: ''
  });

  // State: Current sorting configuration
  const [sorting, setSorting] = useState({
    field: null,      // Field to sort by ('region' or 'channel')
    direction: 'asc'  // Sort direction ('asc' or 'desc')
  });

  // State: Set of expanded region keys
  const [expandedRegions, setExpandedRegions] = useState(new Set());

  /**
   * Memoized filtered data
   * Applies region and channel filters, then sorts the results
   */
  const filteredData = useMemo(() => {
    let result = marketingData;

    // Apply region filter
    if (filters.region) {
      result = result.filter(item => item.region === filters.region);
    }

    // Apply channel filter
    if (filters.channel) {
      result = result.filter(item => item.channel === filters.channel);
    }

    // Apply sorting (only for region and channel fields)
    if (sorting.field) {
      result = [...result].sort((a, b) => {
        const aValue = a[sorting.field].toLowerCase();
        const bValue = b[sorting.field].toLowerCase();
        if (sorting.direction === 'asc') {
          return aValue.localeCompare(bValue);
        } else {
          return bValue.localeCompare(aValue);
        }
      });
    }

    return result;
  }, [filters, sorting]);

  /**
   * Memoized computed totals
   * Calculates aggregate metrics from filtered data:
   * - Total spend, impressions, conversions, clicks
   * - Click-through rate (CTR)
   */
  const computedTotals = useMemo(() => {
    const totals = filteredData.reduce((acc, item) => {
      acc.totalSpend += item.spend;
      acc.totalImpressions += item.impressions;
      acc.totalConversions += item.conversions;
      acc.totalClicks += item.clicks;
      return acc;
    }, {
      totalSpend: 0,
      totalImpressions: 0,
      totalConversions: 0,
      totalClicks: 0
    });

    // Calculate CTR: (Total Clicks / Total Impressions) * 100
    const ctr = totals.totalImpressions > 0 
      ? (totals.totalClicks / totals.totalImpressions) * 100 
      : 0;

    return {
      ...totals,
      ctr: parseFloat(ctr.toFixed(2))
    };
  }, [filteredData]);

  /**
   * Memoized grouped data
   * Groups filtered data by region for expand/collapse functionality
   */
  const groupedData = useMemo(() => {
    const grouped = {};
    filteredData.forEach(item => {
      if (!grouped[item.region]) {
        grouped[item.region] = [];
      }
      grouped[item.region].push(item);
    });
    return grouped;
  }, [filteredData]);

  /**
   * Memoized unique regions
   * Extracts all unique region values from the full dataset for filter options
   */
  const uniqueRegions = useMemo(() => {
    return [...new Set(marketingData.map(item => item.region))].sort();
  }, []);

  /**
   * Memoized unique channels
   * Extracts all unique channel values from the full dataset for filter options
   */
  const uniqueChannels = useMemo(() => {
    return [...new Set(marketingData.map(item => item.channel))].sort();
  }, []);

  /**
   * Memoized all regions list
   * Returns sorted list of all region keys from grouped data
   */
  const allRegions = useMemo(() => {
    return Object.keys(groupedData).sort();
  }, [groupedData]);

  /**
   * Action: Update filters
   * Merges new filter values with existing filters
   */
  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  /**
   * Action: Update sorting
   * Toggles sort direction if same field, otherwise sets new field with ascending direction
   */
  const updateSorting = useCallback((field) => {
    setSorting(prev => {
      // If clicking the same field, toggle direction
      if (prev.field === field) {
        return {
          field,
          direction: prev.direction === 'asc' ? 'desc' : 'asc'
        };
      }
      // Otherwise, set new field with ascending direction
      return {
        field,
        direction: 'asc'
      };
    });
  }, []);

  /**
   * Action: Toggle region expansion
   * Adds or removes region from expanded set
   */
  const toggleRegion = useCallback((region) => {
    setExpandedRegions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(region)) {
        newSet.delete(region);
      } else {
        newSet.add(region);
      }
      return newSet;
    });
  }, []);

  // Context value object
  const value = {
    // Data
    filteredData,      // Filtered and sorted data
    groupedData,       // Data grouped by region
    allRegions,       // List of all region keys
    uniqueRegions,     // Unique region values for filters
    uniqueChannels,    // Unique channel values for filters
    
    // State
    filters,           // Current filter values
    sorting,           // Current sorting configuration
    expandedRegions,   // Set of expanded region keys
    
    // Computed
    computedTotals,    // Aggregated metrics and CTR
    
    // Actions
    updateFilters,     // Function to update filters
    updateSorting,     // Function to update sorting
    toggleRegion       // Function to toggle region expansion
  };

  return (
    <MarketingContext.Provider value={value}>
      {children}
    </MarketingContext.Provider>
  );
};
