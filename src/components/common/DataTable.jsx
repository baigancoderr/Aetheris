import { useMemo, useState } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import EmptyState from './EmptyState';
import Loader from './Loader';

export default function DataTable({
  columns,
  data = [],
  searchable = false,
  searchPlaceholder = 'Search...',
  pageSize = 0,
  loading = false,
  emptyTitle = 'No entries available',
  emptyDescription = 'Try adjusting your filters or search term.',
  rowKey = 'id',
  highlightRowPredicate,
}) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filteredData = useMemo(() => {
    if (!query.trim()) return data;
    const lower = query.toLowerCase();
    return data.filter((row) =>
      columns.some((col) => {
        const val = row[col.accessor];
        return val != null && String(val).toLowerCase().includes(lower);
      })
    );
  }, [data, columns, query]);

  const totalPages = pageSize > 0 ? Math.max(1, Math.ceil(filteredData.length / pageSize)) : 1;
  const safePage = Math.min(page, totalPages);

  const visibleData = useMemo(() => {
    if (pageSize <= 0) return filteredData;
    const start = (safePage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, pageSize, safePage]);

  if (loading) return <Loader rows={5} />;

  return (
    <div className="space-y-4">
      {searchable && (
        <div className="relative max-w-xs">
          <Search className="w-4 h-4 text-[#A5A5A5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder={searchPlaceholder}
            className="w-full pl-10 pr-4 py-2 text-sm bg-[#090909] border border-[#F5B51B]/30 rounded-xl text-white placeholder:text-[#737373] focus:outline-none focus:border-[#F5B51B] transition-colors"
          />
        </div>
      )}

      {visibleData.length === 0 ? (
        <EmptyState title={emptyTitle} description={emptyDescription} />
      ) : (
        <div className="overflow-x-auto -mx-1 px-1">
          <table className="w-full border-collapse text-left min-w-[600px]">
            <thead>
              <tr className="border-b border-[#F5B51B]/25 text-xs font-medium text-[#A5A5A5]">
                {columns.map((col) => (
                  <th
                    key={col.key || col.accessor}
                    className={`py-3 px-3 whitespace-nowrap ${
                      col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'
                    } ${col.className || ''}`}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {visibleData.map((row, idx) => {
                const highlighted = highlightRowPredicate ? highlightRowPredicate(row) : false;
                return (
                  <tr
                    key={row[rowKey] || idx}
                    className={`transition-colors ${
                      highlighted
                        ? 'bg-[#F5B51B]/12 border border-[#F5B51B]/45'
                        : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    {columns.map((col) => (
                      <td
                        key={col.key || col.accessor}
                        className={`py-3 px-3 whitespace-nowrap tabular-nums ${
                          col.align === 'right'
                            ? 'text-right'
                            : col.align === 'center'
                            ? 'text-center'
                            : 'text-left'
                        } ${col.className || ''}`}
                      >
                        {col.render ? col.render(row, idx) : row[col.accessor]}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {pageSize > 0 && totalPages > 1 && (
        <div className="flex items-center justify-between pt-2 text-xs text-[#A5A5A5]">
          <span className="tabular-nums">
            Showing {(safePage - 1) * pageSize + 1}–
            {Math.min(safePage * pageSize, filteredData.length)} of {filteredData.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="p-1.5 rounded-lg border border-[#F5B51B]/30 hover:border-[#F5B51B] disabled:opacity-40 cursor-pointer"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="tabular-nums font-medium text-white">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="p-1.5 rounded-lg border border-[#F5B51B]/30 hover:border-[#F5B51B] disabled:opacity-40 cursor-pointer"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
