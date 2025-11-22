/**
 * MarketingTable Component
 * 
 * Displays marketing data in an expandable table format.
 * Uses the reusable ExpandableTable component with marketing-specific configuration.
 * 
 * Features:
 * - Grouped by region with expand/collapse
 * - Sortable region and channel columns
 * - Filterable region and channel columns
 * - Automatic formatting for currency and numbers
 * - Lifesight brand color theme
 * 
 * This is an example implementation showing how to use ExpandableTable
 * for marketing data. Other teams can use this as a reference or create
 * their own implementations.
 */

import React, { useMemo } from 'react';
import { useMarketing } from '../context/MarketingContext';
import ExpandableTable from './ExpandableTable';

const MarketingTable = React.memo(() => {
  const { 
    groupedData, 
    expandedRegions, 
    sorting,
    filters,
    uniqueRegions,
    uniqueChannels,
    toggleRegion,
    updateSorting,
    updateFilters
  } = useMarketing();

  /**
   * Lifesight brand theme configuration
   * Teams/clients can override this with their own theme
   */
  const lifesightTheme = useMemo(() => ({
    primary: '#667eea',
    secondary: '#764ba2',
    background: '#ffffff',
    text: '#333333',
    border: '#e0e0e0',
    hover: '#f5f5f5',
    selected: '#e3f2fd',
    headerBg: '#f5f5f5',
    groupBg: '#f0f4ff',
    groupHover: '#e0e9ff'
  }), []);

  /**
   * Column definitions
   * Defines table structure, sorting, filtering, and formatting for each column
   */
  const columns = useMemo(() => [
    {
      key: 'region',
      label: 'Region',
      sortable: true,
      filterable: true,
      filterOptions: uniqueRegions
    },
    {
      key: 'channel',
      label: 'Channel',
      sortable: true,
      filterable: true,
      filterOptions: uniqueChannels,
      cellClassName: 'channel-cell'  // Custom styling for channel cells
    },
    {
      key: 'spend',
      label: 'Spend',
      type: 'currency',  // Automatically formats as currency
      sortable: false,
      editable: false  // Disable editing for spend (can be enabled if needed)
    },
    {
      key: 'impressions',
      label: 'Impressions',
      type: 'number',  // Automatically formats as number
      sortable: false,
      editable: false
    },
    {
      key: 'conversions',
      label: 'Conversions',
      type: 'number',
      sortable: false,
      editable: false
    },
    {
      key: 'clicks',
      label: 'Clicks',
      type: 'number',
      sortable: false,
      editable: false
    }
  ], [uniqueRegions, uniqueChannels]);

  /**
   * Prepare flat data array for the table
   * ExpandableTable expects a flat array and will group it internally
   */
  const tableData = useMemo(() => {
    const flatData = [];
    Object.keys(groupedData).forEach(region => {
      groupedData[region].forEach(record => {
        flatData.push(record);
      });
    });
    return flatData;
  }, [groupedData]);

  /**
   * Grouping configuration
   * Tells ExpandableTable to group data by the 'region' field
   */
  const grouping = useMemo(() => ({
    field: 'region',
    labelField: 'region',
    renderLabel: (region) => region
  }), []);

  return (
    <ExpandableTable
      data={tableData}
      columns={columns}
      grouping={grouping}
      theme={lifesightTheme}
      sorting={sorting}
      onSort={updateSorting}
      filters={filters}
      onFilter={updateFilters}
      defaultExpanded={expandedRegions}
      onGroupToggle={(groupKey, isExpanded) => {
        // Toggle region expansion state
        toggleRegion(groupKey);
      }}
      enableSorting={true}
      enableFiltering={true}
      enableEditing={false}  // Can be enabled if editing is needed
      enableSelection={false}  // Can be enabled if row selection is needed
      enableActions={false}  // Can be enabled if action buttons are needed
      enableExport={true}  // Enable CSV export
      emptyMessage="No marketing data available"
    />
  );
});

MarketingTable.displayName = 'MarketingTable';

export default MarketingTable;
