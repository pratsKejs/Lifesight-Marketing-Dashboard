/**
 * ExpandableTable Usage Examples
 * 
 * This file demonstrates various ways to use the ExpandableTable component
 * with different configurations, themes, and features.
 * 
 * Copy and adapt these examples for your specific use case.
 */

import React, { useState } from 'react';
import ExpandableTable from './ExpandableTable';

// ============================================================================
// Example 1: Basic Table with Custom Theme
// ============================================================================
export const BasicTableWithTheme = () => {
  const data = [
    { id: 1, category: 'Electronics', product: 'Laptop', price: 999, stock: 50 },
    { id: 2, category: 'Electronics', product: 'Phone', price: 699, stock: 100 },
    { id: 3, category: 'Clothing', product: 'Shirt', price: 29, stock: 200 },
  ];

  const columns = [
    { key: 'category', label: 'Category', sortable: true, filterable: true },
    { key: 'product', label: 'Product', sortable: true },
    { key: 'price', label: 'Price', type: 'currency' },
    { key: 'stock', label: 'Stock', type: 'number' },
  ];

  // Custom blue theme
  const blueTheme = {
    primary: '#2196F3',
    secondary: '#1976D2',
    background: '#FFFFFF',
    text: '#212121',
    border: '#E0E0E0',
    hover: '#F5F5F5',
    selected: '#E3F2FD',
    headerBg: '#F5F5F5',
    groupBg: '#E3F2FD',
    groupHover: '#BBDEFB'
  };

  return (
    <ExpandableTable
      data={data}
      columns={columns}
      grouping={{ field: 'category' }}
      theme={blueTheme}
    />
  );
};

// ============================================================================
// Example 2: Table with Inline Editing
// ============================================================================
export const EditableTable = () => {
  const [data, setData] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', age: 30 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25 },
  ]);

  const columns = [
    { key: 'name', label: 'Name', sortable: true, editable: true },
    { key: 'email', label: 'Email', sortable: true, editable: true, inputType: 'email' },
    { key: 'age', label: 'Age', type: 'number', editable: true, inputType: 'number' },
  ];

  const handleEdit = (rowId, columnKey, newValue) => {
    setData(prev => prev.map(item => 
      item.id === rowId ? { ...item, [columnKey]: newValue } : item
    ));
    console.log(`Edited ${columnKey} for row ${rowId}: ${newValue}`);
  };

  return (
    <ExpandableTable
      data={data}
      columns={columns}
      enableEditing={true}
      onRowEdit={handleEdit}
      theme={{
        primary: '#4CAF50',
        secondary: '#388E3C',
        background: '#FFFFFF',
        text: '#212121',
        border: '#E0E0E0',
        hover: '#F5F5F5',
        selected: '#E8F5E9',
        headerBg: '#F5F5F5',
        groupBg: '#E8F5E9',
        groupHover: '#C8E6C9'
      }}
    />
  );
};

// ============================================================================
// Example 3: Table with Row Selection and Actions
// ============================================================================
export const TableWithSelectionAndActions = () => {
  const [data, setData] = useState([
    { id: 1, task: 'Complete project', status: 'Pending', priority: 'High' },
    { id: 2, task: 'Review code', status: 'In Progress', priority: 'Medium' },
    { id: 3, task: 'Write tests', status: 'Pending', priority: 'Low' },
  ]);

  const [selectedRows, setSelectedRows] = useState([]);

  const columns = [
    { key: 'task', label: 'Task', sortable: true },
    { key: 'status', label: 'Status', sortable: true, filterable: true },
    { key: 'priority', label: 'Priority', sortable: true, filterable: true },
  ];

  const handleDelete = (rowId) => {
    setData(prev => prev.filter(item => item.id !== rowId));
    setSelectedRows(prev => prev.filter(id => id !== rowId));
  };

  const handleBulkDelete = () => {
    setData(prev => prev.filter(item => !selectedRows.includes(item.id)));
    setSelectedRows([]);
  };

  return (
    <div>
      {selectedRows.length > 0 && (
        <div style={{ marginBottom: '10px' }}>
          <button onClick={handleBulkDelete}>
            Delete Selected ({selectedRows.length})
          </button>
        </div>
      )}
      <ExpandableTable
        data={data}
        columns={columns}
        enableSelection={true}
        enableActions={true}
        selectedRows={selectedRows}
        onSelectionChange={setSelectedRows}
        onRowDelete={handleDelete}
        theme={{
          primary: '#FF5722',
          secondary: '#E64A19',
          background: '#FFFFFF',
          text: '#212121',
          border: '#E0E0E0',
          hover: '#F5F5F5',
          selected: '#FFEBEE',
          headerBg: '#F5F5F5',
          groupBg: '#FFEBEE',
          groupHover: '#FFCDD2'
        }}
      />
    </div>
  );
};

// ============================================================================
// Example 4: Table with Custom Renderers
// ============================================================================
export const TableWithCustomRenderers = () => {
  const data = [
    { id: 1, name: 'Product A', rating: 4.5, status: 'active' },
    { id: 2, name: 'Product B', rating: 3.2, status: 'inactive' },
  ];

  const columns = [
    { key: 'name', label: 'Product Name', sortable: true },
    { 
      key: 'rating', 
      label: 'Rating',
      render: (value) => (
        <div>
          {'★'.repeat(Math.floor(value))}
          {'☆'.repeat(5 - Math.floor(value))}
          <span style={{ marginLeft: '8px' }}>{value.toFixed(1)}</span>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span style={{
          padding: '4px 8px',
          borderRadius: '4px',
          backgroundColor: value === 'active' ? '#4CAF50' : '#9E9E9E',
          color: 'white',
          fontSize: '12px'
        }}>
          {value.toUpperCase()}
        </span>
      )
    },
  ];

  return (
    <ExpandableTable
      data={data}
      columns={columns}
      theme={{
        primary: '#9C27B0',
        secondary: '#7B1FA2',
        background: '#FFFFFF',
        text: '#212121',
        border: '#E0E0E0',
        hover: '#F5F5F5',
        selected: '#F3E5F5',
        headerBg: '#F5F5F5',
        groupBg: '#F3E5F5',
        groupHover: '#E1BEE7'
      }}
    />
  );
};

// ============================================================================
// Example 5: Full-Featured Table
// ============================================================================
export const FullFeaturedTable = () => {
  const [data, setData] = useState([
    { id: 1, department: 'Sales', employee: 'Alice', salary: 50000, active: true },
    { id: 2, department: 'Sales', employee: 'Bob', salary: 55000, active: true },
    { id: 3, department: 'IT', employee: 'Charlie', salary: 70000, active: false },
  ]);

  const [selectedRows, setSelectedRows] = useState([]);
  const [sorting, setSorting] = useState({ field: null, direction: 'asc' });
  const [filters, setFilters] = useState({});

  const columns = [
    { 
      key: 'department', 
      label: 'Department', 
      sortable: true, 
      filterable: true 
    },
    { 
      key: 'employee', 
      label: 'Employee', 
      sortable: true,
      editable: true
    },
    { 
      key: 'salary', 
      label: 'Salary', 
      type: 'currency',
      editable: true,
      inputType: 'number'
    },
    {
      key: 'active',
      label: 'Active',
      render: (value) => value ? '✓' : '✗'
    },
  ];

  const handleEdit = (rowId, columnKey, newValue) => {
    setData(prev => prev.map(item => 
      item.id === rowId 
        ? { ...item, [columnKey]: columnKey === 'salary' ? parseFloat(newValue) : newValue }
        : item
    ));
  };

  const handleDelete = (rowId) => {
    setData(prev => prev.filter(item => item.id !== rowId));
  };

  const customTheme = {
    primary: '#00BCD4',
    secondary: '#0097A7',
    background: '#FFFFFF',
    text: '#212121',
    border: '#E0E0E0',
    hover: '#F5F5F5',
    selected: '#E0F7FA',
    headerBg: '#F5F5F5',
    groupBg: '#E0F7FA',
    groupHover: '#B2EBF2'
  };

  return (
    <ExpandableTable
      data={data}
      columns={columns}
      grouping={{ field: 'department' }}
      theme={customTheme}
      sorting={sorting}
      onSort={(field) => {
        setSorting(prev => ({
          field,
          direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
        }));
      }}
      filters={filters}
      onFilter={(newFilters) => setFilters(prev => ({ ...prev, ...newFilters }))}
      enableSorting={true}
      enableFiltering={true}
      enableEditing={true}
      enableSelection={true}
      enableActions={true}
      enableExport={true}
      selectedRows={selectedRows}
      onSelectionChange={setSelectedRows}
      onRowEdit={handleEdit}
      onRowDelete={handleDelete}
    />
  );
};

// ============================================================================
// Example 6: Dark Theme Table
// ============================================================================
export const DarkThemeTable = () => {
  const data = [
    { id: 1, category: 'A', item: 'Item 1', value: 100 },
    { id: 2, category: 'A', item: 'Item 2', value: 200 },
    { id: 3, category: 'B', item: 'Item 3', value: 150 },
  ];

  const columns = [
    { key: 'category', label: 'Category', sortable: true },
    { key: 'item', label: 'Item', sortable: true },
    { key: 'value', label: 'Value', type: 'number' },
  ];

  const darkTheme = {
    primary: '#64B5F6',
    secondary: '#42A5F5',
    background: '#1E1E1E',
    text: '#FFFFFF',
    border: '#424242',
    hover: '#2E2E2E',
    selected: '#1565C0',
    headerBg: '#2E2E2E',
    groupBg: '#1565C0',
    groupHover: '#1976D2'
  };

  return (
    <div style={{ backgroundColor: '#121212', padding: '20px' }}>
      <ExpandableTable
        data={data}
        columns={columns}
        grouping={{ field: 'category' }}
        theme={darkTheme}
      />
    </div>
  );
};

