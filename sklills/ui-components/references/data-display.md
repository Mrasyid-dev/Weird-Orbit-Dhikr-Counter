# Data Display Patterns

## Data Table

```tsx
interface Column<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  isLoading?: boolean;
  emptyMessage?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  onSort?: (key: string) => void;
}

export function DataTable<T extends { id: string }>({
  columns, data, isLoading, emptyMessage = "No data found", sortBy, sortOrder, onSort,
}: DataTableProps<T>) {
  if (isLoading) return <TableSkeleton columns={columns.length} rows={5} />;

  if (data.length === 0) {
    return (
      <div className="empty-state">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper" role="region" aria-label="Data table" tabIndex={0}>
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={String(col.key)} onClick={() => col.sortable && onSort?.(String(col.key))}
                  aria-sort={sortBy === col.key ? sortOrder : undefined}
                  className={col.sortable ? "sortable" : ""}>
                {col.label}
                {sortBy === col.key && (sortOrder === "asc" ? " ↑" : " ↓")}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={String(col.key)}>
                  {col.render ? col.render(row[col.key], row) : String(row[col.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

## Card Grid

```tsx
export function CardGrid<T extends { id: string }>({
  items, renderCard, columns = 3, isLoading, emptyMessage,
}: {
  items: T[];
  renderCard: (item: T) => React.ReactNode;
  columns?: number;
  isLoading?: boolean;
  emptyMessage?: string;
}) {
  if (isLoading) return <CardGridSkeleton count={columns * 2} />;
  if (items.length === 0) return <EmptyState message={emptyMessage} />;

  return (
    <div className="card-grid" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {items.map((item) => (
        <div key={item.id} className="card">{renderCard(item)}</div>
      ))}
    </div>
  );
}
```

## Pagination

```tsx
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  // Show max 7 page buttons: [1] ... [4] [5] [6] ... [20]
  const getPages = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: (number | "...")[] = [1];
    if (currentPage > 3) pages.push("...");
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
    return pages;
  };

  return (
    <nav aria-label="Pagination">
      <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>Previous</button>
      {getPages().map((page, i) =>
        page === "..." ? <span key={`ellipsis-${i}`}>…</span> : (
          <button key={page} onClick={() => onPageChange(page as number)}
                  aria-current={page === currentPage ? "page" : undefined}
                  className={page === currentPage ? "active" : ""}>{page}</button>
        )
      )}
      <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
    </nav>
  );
}
```

## State Components

```tsx
// Empty state
export function EmptyState({ icon, title, message, action }: {
  icon?: React.ReactNode; title?: string; message?: string;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <div className="empty-state">
      {icon && <div className="empty-icon">{icon}</div>}
      <h3>{title || "Nothing here yet"}</h3>
      {message && <p>{message}</p>}
      {action && <button onClick={action.onClick}>{action.label}</button>}
    </div>
  );
}

// Skeleton loader
export function Skeleton({ width, height, rounded }: { width?: string; height?: string; rounded?: boolean }) {
  return <div className={`skeleton ${rounded ? "rounded" : ""}`} style={{ width, height }} />;
}

// Error state
export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="error-state" role="alert">
      <p>{message}</p>
      {onRetry && <button onClick={onRetry}>Try again</button>}
    </div>
  );
}
```
