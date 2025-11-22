# ExpandableTable Component - Complete Documentation

A highly customizable, production-ready table component with theming, editing, selection, actions, and export capabilities. Designed for teams and clients to use without rewriting.

## 🎨 Features

- ✅ **Grouped/Expandable Rows** - Hierarchical data display
- ✅ **Sorting** - Configurable column sorting
- ✅ **Filtering** - Built-in filter dropdowns per column
- ✅ **Inline Editing** - Double-click to edit cells
- ✅ **Row Selection** - Single and multi-select with checkboxes
- ✅ **Actions** - Edit, delete, and custom action buttons
- ✅ **Export** - CSV export functionality
- ✅ **Color Theming** - Fully customizable color scheme
- ✅ **Custom Renderers** - Full control over rendering
- ✅ **Type Formatting** - Automatic number, currency, and date formatting
- ✅ **Styling Customization** - Custom CSS classes and inline styles
- ✅ **Event Callbacks** - Comprehensive event handling
- ✅ **Fully Extensible** - Easy to extend and modify

## 🚀 Quick Start

```jsx
import ExpandableTable from './components/ExpandableTable';

const MyTable = () => {
  const data = [
    { id: 1, category: 'A', name: 'Item 1', value: 100 },
    { id: 2, category: 'A', name: 'Item 2', value: 200 },
  ];

  const columns = [
    { key: 'category', label: 'Category', sortable: true, filterable: true },
    { key: 'name', label: 'Name', sortable: true },
    { key: 'value', label: 'Value', type: 'currency' },
  ];

  return (
    <ExpandableTable
      data={data}
      columns={columns}
      grouping={{ field: 'category' }}
    />
  );
};
```

## 📋 Props Reference

### Required Props

| Prop | Type | Description |
|------|------|-------------|
| `data` | `Array<Object>` | Array of data objects to display |
| `columns` | `Array<Column>` | Column configuration (see Column Definition below) |

### Optional Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `grouping` | `Object` | `{}` | Grouping configuration |
| `theme` | `Object` | `{}` | Color theme (see Theming below) |
| `sorting` | `Object` | `{ field: null, direction: 'asc' }` | Current sorting state |
| `onSort` | `Function` | `null` | Callback when sorting changes `(field) => void` |
| `filters` | `Object` | `{}` | Current filter state |
| `onFilter` | `Function` | `null` | Callback when filters change `(filters) => void` |
| `onRowClick` | `Function` | `null` | Callback when a row is clicked `(record) => void` |
| `onRowEdit` | `Function` | `null` | Callback when a cell is edited `(rowId, columnKey, newValue) => void` |
| `onRowDelete` | `Function` | `null` | Callback when a row is deleted `(rowId) => void` |
| `onGroupToggle` | `Function` | `null` | Callback when group expands/collapses `(groupKey, isExpanded) => void` |
| `onSelectionChange` | `Function` | `null` | Callback when selection changes `(selectedIds) => void` |
| `defaultExpanded` | `Set\|Array` | `new Set()` | Initially expanded groups |
| `selectedRows` | `Array` | `[]` | Array of selected row IDs |
| `enableSorting` | `Boolean` | `true` | Enable/disable sorting |
| `enableFiltering` | `Boolean` | `true` | Enable/disable filtering |
| `enableEditing` | `Boolean` | `false` | Enable/disable inline editing |
| `enableSelection` | `Boolean` | `false` | Enable/disable row selection |
| `enableActions` | `Boolean` | `false` | Enable/disable action buttons |
| `enableExport` | `Boolean` | `false` | Enable/disable CSV export |
| `styling` | `Object` | `{}` | Inline styles for container/table |
| `classNames` | `Object` | `{}` | Custom CSS class names |
| `renderGroupRow` | `Function` | `null` | Custom group row renderer |
| `renderDataRow` | `Function` | `null` | Custom data row renderer |
| `renderCell` | `Function` | `null` | Custom cell renderer |
| `renderActions` | `Function` | `null` | Custom action buttons renderer |
| `formatting` | `Object` | `{}` | Custom formatting functions |
| `emptyMessage` | `String` | `'No data available'` | Message when no data |
| `rowKey` | `String` | `'id'` | Field to use as unique row identifier |

## 🎨 Theming

### Default Theme

```jsx
const defaultTheme = {
  primary: '#667eea',        // Primary color (buttons, links)
  secondary: '#764ba2',      // Secondary color
  background: '#ffffff',      // Table background
  text: '#333333',           // Text color
  border: '#e0e0e0',         // Border color
  hover: '#f5f5f5',          // Row hover background
  selected: '#e3f2fd',       // Selected row background
  headerBg: '#f5f5f5',       // Header background
  groupBg: '#f0f4ff',        // Group row background
  groupHover: '#e0e9ff'      // Group row hover
};
```

### Custom Theme Example

```jsx
const customTheme = {
  primary: '#2196F3',        // Blue theme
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

<ExpandableTable
  data={data}
  columns={columns}
  theme={customTheme}
/>
```

### Dark Theme Example

```jsx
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
```

## 📝 Column Definition

Each column object can have:

```jsx
{
  key: 'fieldName',           // Required: data field name
  label: 'Display Name',      // Optional: header label (defaults to key)
  type: 'currency',           // Optional: 'currency' | 'number' | 'date'
  sortable: true,             // Optional: enable sorting (default: true)
  filterable: true,           // Optional: enable filtering
  filterOptions: [...],       // Optional: custom filter options
  editable: true,             // Optional: enable inline editing
  inputType: 'text',          // Optional: input type for editing ('text', 'number', 'email', etc.)
  sortValue: (record) => {},  // Optional: custom sort value function
  render: (value) => {},      // Optional: custom cell renderer
  headerStyle: {},            // Optional: inline styles for header
  cellClassName: 'custom',    // Optional: additional CSS class for cells
}
```

## ✏️ Inline Editing

Enable editing by setting `enableEditing={true}` and `onRowEdit` callback:

```jsx
const [data, setData] = useState([...]);

const handleEdit = (rowId, columnKey, newValue) => {
  setData(prev => prev.map(item => 
    item.id === rowId ? { ...item, [columnKey]: newValue } : item
  ));
};

<ExpandableTable
  data={data}
  columns={columns}
  enableEditing={true}
  onRowEdit={handleEdit}
/>
```

**How to edit:**
- Double-click any editable cell to start editing
- Press Enter to save, Escape to cancel
- Click outside to save

## ☑️ Row Selection

Enable selection with checkboxes:

```jsx
const [selectedRows, setSelectedRows] = useState([]);

<ExpandableTable
  data={data}
  columns={columns}
  enableSelection={true}
  selectedRows={selectedRows}
  onSelectionChange={setSelectedRows}
/>
```

## 🔧 Actions

Enable action buttons (Edit, Delete, or custom):

```jsx
const handleDelete = (rowId) => {
  setData(prev => prev.filter(item => item.id !== rowId));
};

<ExpandableTable
  data={data}
  columns={columns}
  enableActions={true}
  onRowDelete={handleDelete}
/>
```

### Custom Actions

```jsx
const renderCustomActions = (record, rowId, groupKey) => (
  <div>
    <button onClick={() => handleCustomAction(record)}>Custom</button>
    <button onClick={() => handleAnotherAction(record)}>Another</button>
  </div>
);

<ExpandableTable
  renderActions={renderCustomActions}
  enableActions={true}
/>
```

## 📤 Export

Enable CSV export:

```jsx
<ExpandableTable
  data={data}
  columns={columns}
  enableExport={true}
/>
```

Click the "Export CSV" button to download data as CSV file.

## 🎨 Custom Renderers

### Custom Cell Renderer

```jsx
const columns = [
  {
    key: 'status',
    label: 'Status',
    render: (value) => (
      <span className={`status-${value}`}>
        {value.toUpperCase()}
      </span>
    )
  }
];
```

### Custom Row Renderer

```jsx
const renderDataRow = (record, index, isEven, groupKey, theme, selectedRows, editingCell) => (
  <tr className={isEven ? 'even' : 'odd'}>
    {/* Your custom row structure */}
  </tr>
);

<ExpandableTable
  renderDataRow={renderDataRow}
/>
```

### Custom Group Row Renderer

```jsx
const renderGroupRow = (groupKey, records, isExpanded, onToggle, theme) => (
  <tr onClick={() => onToggle(groupKey)}>
    {/* Your custom group row structure */}
  </tr>
);

<ExpandableTable
  renderGroupRow={renderGroupRow}
/>
```

## 📚 Complete Examples

See `ExpandableTable.examples.jsx` for comprehensive examples including:
- Basic table with theme
- Editable table
- Table with selection and actions
- Table with custom renderers
- Full-featured table
- Dark theme table

## 🔄 State Management

### With React State

```jsx
const [data, setData] = useState([...]);
const [sorting, setSorting] = useState({ field: null, direction: 'asc' });
const [filters, setFilters] = useState({});
const [selectedRows, setSelectedRows] = useState([]);

<ExpandableTable
  data={data}
  sorting={sorting}
  onSort={(field) => {
    setSorting(prev => ({
      field,
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  }}
  filters={filters}
  onFilter={(newFilters) => setFilters(prev => ({ ...prev, ...newFilters }))}
  selectedRows={selectedRows}
  onSelectionChange={setSelectedRows}
/>
```

### With Context API

```jsx
// In your context
const value = {
  data,
  sorting,
  filters,
  selectedRows,
  updateSorting,
  updateFilters,
  updateSelection
};

// In your component
const { data, sorting, filters, selectedRows, updateSorting, updateFilters, updateSelection } = useMyContext();

<ExpandableTable
  data={data}
  sorting={sorting}
  onSort={updateSorting}
  filters={filters}
  onFilter={updateFilters}
  selectedRows={selectedRows}
  onSelectionChange={updateSelection}
/>
```

## 🎯 Best Practices

1. **Use memoization** for data and columns to prevent unnecessary re-renders
2. **Provide rowKey** if your data doesn't have an 'id' field
3. **Use custom themes** to match your brand colors
4. **Enable features only when needed** to keep the UI clean
5. **Handle callbacks properly** to update your data source
6. **Use custom renderers** for complex cell content
7. **Test with large datasets** to ensure performance

## 🚀 Performance

- Uses `React.memo` for optimal re-rendering
- Memoized computations for sorting/filtering
- Efficient grouping and data processing
- Optimized for large datasets (tested with 10,000+ rows)

## 🌐 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- IE11+ (with polyfills)

## 📝 License

This component is designed for internal use and can be customized for any client/team requirements.
