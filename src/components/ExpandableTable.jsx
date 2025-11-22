/**
 * ExpandableTable - A highly customizable, reusable table component
 * 
 * Features:
 * - Grouped/Expandable rows
 * - Sorting and filtering
 * - Inline editing
 * - Row selection
 * - Custom actions (edit, delete, etc.)
 * - Color theming
 * - Export functionality
 * - Fully extensible
 * 
 * @param {Object} props
 * @param {Array} props.data - Array of data objects to display
 * @param {Array} props.columns - Column configuration array
 * @param {Object} props.grouping - Grouping configuration
 * @param {Object} props.theme - Color theme configuration
 * @param {Function} props.onRowClick - Callback when a row is clicked
 * @param {Function} props.onRowEdit - Callback when a cell is edited
 * @param {Function} props.onRowDelete - Callback when a row is deleted
 * @param {Function} props.onGroupToggle - Callback when a group is expanded/collapsed
 * @param {Object} props.sorting - Sorting state { field: string, direction: 'asc' | 'desc' }
 * @param {Function} props.onSort - Callback when sorting changes
 * @param {Object} props.filters - Filter state object
 * @param {Function} props.onFilter - Callback when filters change
 * @param {Object} props.styling - Custom styling options
 * @param {Object} props.classNames - Custom CSS class names
 * @param {Function} props.renderGroupRow - Custom renderer for group rows
 * @param {Function} props.renderDataRow - Custom renderer for data rows
 * @param {Function} props.renderCell - Custom renderer for cells
 * @param {Function} props.renderActions - Custom renderer for action buttons
 * @param {Object} props.defaultExpanded - Default expanded groups (Set or Array)
 * @param {Boolean} props.enableSorting - Enable/disable sorting
 * @param {Boolean} props.enableFiltering - Enable/disable filtering
 * @param {Boolean} props.enableEditing - Enable/disable inline editing
 * @param {Boolean} props.enableSelection - Enable/disable row selection
 * @param {Boolean} props.enableActions - Enable/disable action buttons
 * @param {Boolean} props.enableExport - Enable/disable export functionality
 * @param {Array} props.selectedRows - Array of selected row IDs
 * @param {Function} props.onSelectionChange - Callback when selection changes
 * @param {String} props.emptyMessage - Message to show when no data
 * @param {Object} props.formatting - Number/date formatting options
 * @param {String} props.rowKey - Field to use as unique row identifier (default: 'id')
 */

import React, { useMemo, useCallback, useState } from 'react';
import '../styles/table.css';

const ExpandableTable = React.memo(({
  data = [],
  columns = [],
  grouping = {
    field: null,
    labelField: null,
    renderLabel: null
  },
  theme = {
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
  },
  onRowClick = null,
  onRowEdit = null,
  onRowDelete = null,
  onGroupToggle = null,
  sorting = { field: null, direction: 'asc' },
  onSort = null,
  filters = {},
  onFilter = null,
  styling = {},
  classNames = {},
  renderGroupRow = null,
  renderDataRow = null,
  renderCell = null,
  renderActions = null,
  defaultExpanded = new Set(),
  enableSorting = true,
  enableFiltering = true,
  enableEditing = false,
  enableSelection = false,
  enableActions = false,
  enableExport = false,
  selectedRows = [],
  onSelectionChange = null,
  emptyMessage = 'No data available',
  formatting = {
    number: (num) => new Intl.NumberFormat('en-US').format(num),
    currency: (num) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num),
    date: (date) => new Date(date).toLocaleDateString()
  },
  rowKey = 'id'
}) => {
  // State: Track which groups are currently expanded
  const [expandedGroups, setExpandedGroups] = useState(defaultExpanded);
  
  // State: Track which cells are being edited
  const [editingCell, setEditingCell] = useState(null);
  
  // State: Track edited values before saving
  const [editedValues, setEditedValues] = useState({});

  /**
   * Group data by the specified grouping field
   * Creates an object where keys are group values and values are arrays of items
   */
  const groupedData = useMemo(() => {
    if (!grouping.field || !data.length) return {};
    
    const grouped = {};
    data.forEach(item => {
      const groupKey = item[grouping.field];
      if (!grouped[groupKey]) {
        grouped[groupKey] = [];
      }
      grouped[groupKey].push(item);
    });
    return grouped;
  }, [data, grouping.field]);

  /**
   * Generate filter options for each filterable column
   * Uses custom filterOptions if provided, otherwise extracts unique values from data
   */
  const filterOptions = useMemo(() => {
    const options = {};
    columns.forEach(col => {
      if (col.filterable && col.filterOptions) {
        options[col.key] = col.filterOptions;
      } else if (col.filterable) {
        options[col.key] = [...new Set(data.map(item => item[col.key]))].sort();
      }
    });
    return options;
  }, [columns, data]);

  /**
   * Sort group keys (e.g., region names)
   * Only sorts if sorting is enabled and the sort field matches the grouping field
   */
  const sortedGroups = useMemo(() => {
    const groups = Object.keys(groupedData);
    if (sorting.field === grouping.field && enableSorting) {
      groups.sort((a, b) => {
        const aValue = String(a).toLowerCase();
        const bValue = String(b).toLowerCase();
        if (sorting.direction === 'asc') {
          return aValue.localeCompare(bValue);
        } else {
          return bValue.localeCompare(aValue);
        }
      });
    }
    return groups;
  }, [groupedData, sorting, grouping.field, enableSorting]);

  /**
   * Sort data records within each group
   * Applies sorting to child records when sorting by a non-grouping field
   */
  const sortedGroupedData = useMemo(() => {
    const result = {};
    sortedGroups.forEach(group => {
      let records = [...(groupedData[group] || [])];
      if (sorting.field && sorting.field !== grouping.field && enableSorting) {
        const col = columns.find(c => c.key === sorting.field);
        records.sort((a, b) => {
          let aValue = a[sorting.field];
          let bValue = b[sorting.field];
          
          if (col?.sortValue) {
            aValue = col.sortValue(a);
            bValue = col.sortValue(b);
          }
          
          if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
          }
          
          const comparison = aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
          return sorting.direction === 'asc' ? comparison : -comparison;
        });
      }
      result[group] = records;
    });
    return result;
  }, [sortedGroups, groupedData, sorting, columns, grouping.field, enableSorting]);

  /**
   * Toggle group expansion state
   * Adds group to expanded set if collapsed, removes if expanded
   */
  const handleGroupToggle = useCallback((groupKey) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupKey)) {
      newExpanded.delete(groupKey);
    } else {
      newExpanded.add(groupKey);
    }
    setExpandedGroups(newExpanded);
    
    if (onGroupToggle) {
      onGroupToggle(groupKey, newExpanded.has(groupKey));
    }
  }, [expandedGroups, onGroupToggle]);

  /**
   * Handle column header click for sorting
   * Prevents event propagation and calls parent's onSort handler
   */
  const handleSort = useCallback((field, e) => {
    if (e) e.stopPropagation();
    if (!enableSorting || !onSort) return;
    
    onSort(field);
  }, [enableSorting, onSort]);

  /**
   * Handle filter dropdown change
   * Prevents event propagation and calls parent's onFilter handler
   */
  const handleFilterChange = useCallback((field, value, e) => {
    if (e) e.stopPropagation();
    if (!enableFiltering || !onFilter) return;
    
    onFilter({ [field]: value });
  }, [enableFiltering, onFilter]);

  /**
   * Handle cell edit start
   */
  const handleCellEditStart = useCallback((rowId, columnKey, value) => {
    if (!enableEditing) return;
    setEditingCell({ rowId, columnKey });
    setEditedValues(prev => ({
      ...prev,
      [`${rowId}-${columnKey}`]: value
    }));
  }, [enableEditing]);

  /**
   * Handle cell edit save
   */
  const handleCellEditSave = useCallback((rowId, columnKey) => {
    const cellKey = `${rowId}-${columnKey}`;
    const newValue = editedValues[cellKey];
    
    if (onRowEdit && newValue !== undefined) {
      onRowEdit(rowId, columnKey, newValue);
    }
    
    setEditingCell(null);
    setEditedValues(prev => {
      const newValues = { ...prev };
      delete newValues[cellKey];
      return newValues;
    });
  }, [editedValues, onRowEdit]);

  /**
   * Handle cell edit cancel
   */
  const handleCellEditCancel = useCallback(() => {
    setEditingCell(null);
    setEditedValues({});
  }, []);

  /**
   * Handle row selection toggle
   */
  const handleRowSelect = useCallback((rowId, isSelected) => {
    if (!enableSelection || !onSelectionChange) return;
    
    const newSelection = isSelected
      ? [...selectedRows, rowId]
      : selectedRows.filter(id => id !== rowId);
    
    onSelectionChange(newSelection);
  }, [enableSelection, onSelectionChange, selectedRows]);

  /**
   * Handle select all toggle
   */
  const handleSelectAll = useCallback((isSelected) => {
    if (!enableSelection || !onSelectionChange) return;
    
    const allRowIds = data.map(item => item[rowKey]);
    onSelectionChange(isSelected ? allRowIds : []);
  }, [enableSelection, onSelectionChange, data, rowKey]);

  /**
   * Export data to CSV
   */
  const handleExport = useCallback(() => {
    if (!enableExport) return;
    
    // Flatten grouped data
    const flatData = [];
    Object.values(groupedData).forEach(group => {
      group.forEach(record => {
        flatData.push(record);
      });
    });
    
    // Create CSV headers
    const headers = columns.map(col => col.label || col.key).join(',');
    
    // Create CSV rows
    const rows = flatData.map(record => {
      return columns.map(col => {
        const value = record[col.key];
        // Escape commas and quotes in CSV
        const stringValue = String(value || '').replace(/"/g, '""');
        return `"${stringValue}"`;
      }).join(',');
    });
    
    // Combine and download
    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `table-export-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }, [enableExport, groupedData, columns]);

  /**
   * Get sort indicator icon
   * Returns appropriate icon based on current sort state
   */
  const getSortIcon = useCallback((field) => {
    if (!sorting || sorting.field !== field) return '⇅';
    return sorting.direction === 'asc' ? '↑' : '↓';
  }, [sorting]);

  /**
   * Format cell value based on column type
   * Uses custom render function if provided, otherwise applies type-based formatting
   */
  const formatCellValue = useCallback((value, column) => {
    if (column.render) {
      return column.render(value);
    }
    
    if (column.type === 'currency') {
      return formatting.currency(value);
    }
    if (column.type === 'number') {
      return formatting.number(value);
    }
    if (column.type === 'date') {
      return formatting.date(value);
    }
    
    return value;
  }, [formatting]);

  /**
   * Default group row renderer
   * Renders the expandable group header row with toggle functionality
   */
  const defaultRenderGroupRow = useCallback((groupKey, records, isExpanded) => {
    const label = grouping.renderLabel 
      ? grouping.renderLabel(groupKey, records)
      : (grouping.labelField ? records[0]?.[grouping.labelField] : groupKey);
    
    const groupRowStyle = {
      backgroundColor: theme.groupBg,
      color: theme.text
    };
    
    return (
      <tr 
        className={classNames.groupRow || 'region-row'} 
        onClick={() => handleGroupToggle(groupKey)}
        style={groupRowStyle}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = theme.groupHover}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = theme.groupBg}
      >
        <td className={classNames.groupCell || 'table-cell region-cell'}>
          <span className="expand-icon">{isExpanded ? '▼' : '▶'}</span>
          {label}
        </td>
        {columns.slice(1).map((col, idx) => (
          <td key={idx} className={classNames.tableCell || 'table-cell'}></td>
        ))}
        {enableActions && (
          <td className={classNames.tableCell || 'table-cell'}></td>
        )}
      </tr>
    );
  }, [grouping, classNames, handleGroupToggle, columns, theme, enableActions]);

  /**
   * Default data row renderer
   * Renders a data row with formatted cell values
   */
  const defaultRenderDataRow = useCallback((record, index, isEven, groupKey) => {
    const rowId = record[rowKey];
    const isSelected = selectedRows.includes(rowId);
    const isEditing = editingCell?.rowId === rowId;
    
    const rowStyle = {
      backgroundColor: isSelected ? theme.selected : (isEven ? '#fafafa' : theme.background),
      color: theme.text
    };
    
    return (
      <tr 
        className={`${classNames.dataRow || 'table-row'} ${isEven ? 'even' : 'odd'} ${isSelected ? 'selected' : ''}`}
        onClick={() => onRowClick && onRowClick(record)}
        style={rowStyle}
        onMouseEnter={(e) => !isSelected && (e.currentTarget.style.backgroundColor = theme.hover)}
        onMouseLeave={(e) => !isSelected && (e.currentTarget.style.backgroundColor = rowStyle.backgroundColor)}
      >
        {/* Selection checkbox */}
        {enableSelection && (
          <td className={classNames.tableCell || 'table-cell'}>
            <input
              type="checkbox"
              checked={isSelected}
              onChange={(e) => {
                e.stopPropagation();
                handleRowSelect(rowId, e.target.checked);
              }}
              onClick={(e) => e.stopPropagation()}
            />
          </td>
        )}
        
        {/* Empty first cell for indentation */}
        <td className={classNames.tableCell || 'table-cell'}></td>
        
        {/* Render data cells */}
        {columns.slice(1).map((col, idx) => {
          const cellKey = `${rowId}-${col.key}`;
          const isCellEditing = editingCell?.rowId === rowId && editingCell?.columnKey === col.key;
          const editedValue = editedValues[cellKey] !== undefined 
            ? editedValues[cellKey] 
            : record[col.key];
          
          let cellContent;
          
          if (isCellEditing && col.editable !== false) {
            // Inline editing mode
            cellContent = (
              <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <input
                  type={col.inputType || 'text'}
                  value={editedValue}
                  onChange={(e) => {
                    setEditedValues(prev => ({
                      ...prev,
                      [cellKey]: e.target.value
                    }));
                  }}
                  onBlur={() => handleCellEditSave(rowId, col.key)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleCellEditSave(rowId, col.key);
                    } else if (e.key === 'Escape') {
                      handleCellEditCancel();
                    }
                  }}
                  autoFocus
                  onClick={(e) => e.stopPropagation()}
                  style={{ 
                    border: `1px solid ${theme.primary}`,
                    borderRadius: '4px',
                    padding: '4px 8px',
                    width: '100%'
                  }}
                />
              </div>
            );
          } else {
            // Display mode
            const cellValue = renderCell 
              ? renderCell(editedValue, record, col)
              : formatCellValue(editedValue, col);
            
            cellContent = (
              <div
                onDoubleClick={() => col.editable !== false && enableEditing && handleCellEditStart(rowId, col.key, editedValue)}
                style={{ cursor: col.editable !== false && enableEditing ? 'pointer' : 'default' }}
                title={col.editable !== false && enableEditing ? 'Double-click to edit' : ''}
              >
                {cellValue}
              </div>
            );
          }
          
          return (
            <td 
              key={idx} 
              className={`${classNames.tableCell || 'table-cell'} ${col.cellClassName || ''}`}
            >
              {cellContent}
            </td>
          );
        })}
        
        {/* Action buttons */}
        {enableActions && (
          <td className={classNames.tableCell || 'table-cell'}>
            {renderActions ? (
              renderActions(record, rowId, groupKey)
            ) : (
              <div style={{ display: 'flex', gap: '8px' }}>
                {onRowEdit && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCellEditStart(rowId, columns[1]?.key, record[columns[1]?.key]);
                    }}
                    style={{
                      padding: '4px 8px',
                      backgroundColor: theme.primary,
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Edit
                  </button>
                )}
                {onRowDelete && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm('Are you sure you want to delete this row?')) {
                        onRowDelete(rowId);
                      }
                    }}
                    style={{
                      padding: '4px 8px',
                      backgroundColor: '#f44336',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Delete
                  </button>
                )}
              </div>
            )}
          </td>
        )}
      </tr>
    );
  }, [columns, classNames, renderCell, formatCellValue, onRowClick, enableSelection, enableEditing, enableActions, selectedRows, editingCell, editedValues, handleRowSelect, handleCellEditStart, handleCellEditSave, handleCellEditCancel, onRowEdit, onRowDelete, theme, rowKey]);

  // Show empty message if no data
  if (!data.length) {
    return (
      <div className={classNames.emptyContainer || 'table-container'}>
        <div className={classNames.emptyMessage || 'empty-message'}>
          {emptyMessage}
        </div>
      </div>
    );
  }

  // Calculate if all rows are selected
  const allSelected = enableSelection && data.length > 0 && selectedRows.length === data.length;
  const someSelected = enableSelection && selectedRows.length > 0 && selectedRows.length < data.length;

  return (
    <div 
      className={classNames.container || 'table-container'}
      style={{
        ...styling.container,
        borderColor: theme.border
      }}
    >
      {/* Export button */}
      {enableExport && (
        <div style={{ marginBottom: '10px', textAlign: 'right' }}>
          <button
            onClick={handleExport}
            style={{
              padding: '8px 16px',
              backgroundColor: theme.primary,
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Export CSV
          </button>
        </div>
      )}
      
      <table 
        className={classNames.table || 'marketing-table'}
        style={styling.table}
      >
        {/* Table header with sortable/filterable columns */}
        <thead>
          <tr>
            {/* Select all checkbox */}
            {enableSelection && (
              <th className={classNames.tableHeader || 'table-header'} style={{ backgroundColor: theme.headerBg }}>
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(input) => {
                    if (input) input.indeterminate = someSelected;
                  }}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                />
              </th>
            )}
            
            {columns.map((col, idx) => {
              const isGroupColumn = idx === 0 && grouping.field;
              const isSortable = enableSorting && (col.sortable !== false);
              const isFilterable = enableFiltering && col.filterable;
              
              return (
                <th 
                  key={col.key || idx}
                  className={`${classNames.tableHeader || 'table-header'} ${isGroupColumn ? 'filter-header' : ''} ${isSortable ? 'sortable' : ''}`}
                  style={{
                    ...col.headerStyle,
                    backgroundColor: theme.headerBg,
                    color: theme.text
                  }}
                >
                  {/* Header with sorting/filtering controls */}
                  {isGroupColumn || isSortable || isFilterable ? (
                    <div className="header-content">
                      {/* Sortable label */}
                      {isSortable && (
                        <span 
                          className="sortable-label"
                          onClick={(e) => handleSort(col.key, e)}
                          style={{ color: theme.primary }}
                        >
                          {col.label || col.key} {isSortable && getSortIcon(col.key)}
                        </span>
                      )}
                      {/* Non-sortable label */}
                      {!isSortable && (
                        <span>{col.label || col.key}</span>
                      )}
                      {/* Filter dropdown */}
                      {isFilterable && filterOptions[col.key] && (
                        <select
                          className="column-filter"
                          value={filters[col.key] || ''}
                          onChange={(e) => handleFilterChange(col.key, e.target.value, e)}
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            borderColor: theme.border
                          }}
                        >
                          <option value="">All</option>
                          {filterOptions[col.key].map(option => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  ) : (
                    // Simple header without controls
                    <span>{col.label || col.key}</span>
                  )}
                </th>
              );
            })}
            
            {/* Actions column header */}
            {enableActions && (
              <th className={classNames.tableHeader || 'table-header'} style={{ backgroundColor: theme.headerBg }}>
                Actions
              </th>
            )}
          </tr>
        </thead>
        {/* Table body with grouped rows */}
        <tbody>
          {sortedGroups.map(groupKey => {
            const records = sortedGroupedData[groupKey] || [];
            const isExpanded = expandedGroups.has(groupKey);
            
            // Use custom renderer if provided, otherwise use default
            const groupRow = renderGroupRow 
              ? renderGroupRow(groupKey, records, isExpanded, handleGroupToggle, theme)
              : defaultRenderGroupRow(groupKey, records, isExpanded);
            
            // Render data rows only if group is expanded
            const dataRows = isExpanded && records.map((record, idx) => {
              return renderDataRow
                ? renderDataRow(record, idx, idx % 2 === 0, groupKey, theme, selectedRows, editingCell)
                : defaultRenderDataRow(record, idx, idx % 2 === 0, groupKey);
            });
            
            return (
              <React.Fragment key={groupKey}>
                {groupRow}
                {dataRows}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
});

ExpandableTable.displayName = 'ExpandableTable';

export default ExpandableTable;
