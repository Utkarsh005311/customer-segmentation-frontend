'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface Customer {
  id: string | number;
  [key: string]: string | number;
}

interface ResultsTableProps {
  data: Customer[];
  columns: string[];
}

const ITEMS_PER_PAGE = 10;

export function ResultsTable({ data, columns }: ResultsTableProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedData = data.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const truncateText = (text: string | number, maxLength: number = 30): string => {
    const str = String(text);
    return str.length > maxLength ? str.substring(0, maxLength) + '...' : str;
  };

  const getSegmentColor = (segment: string | number): string => {
    const segments: { [key: string]: string } = {
      'Segment 0': 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-200 border border-blue-200 dark:border-blue-800',
      'Segment 1': 'bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-200 border border-purple-200 dark:border-purple-800',
      'Segment 2': 'bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800',
      'Segment 3': 'bg-cyan-50 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-800',
    };
    return segments[String(segment)] || 'bg-gray-50 dark:bg-gray-950 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-800';
  };

  return (
    <div className="space-y-4 slide-up">
      <div className="rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-muted border-b border-border">
                {columns.map((col) => (
                  <th key={col} className="px-4 py-3 text-left text-sm font-semibold text-foreground whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((row, idx) => (
                <tr
                  key={idx}
                  className="border-b border-border hover:bg-primary/5 transition-colors last:border-b-0"
                >
                  {columns.map((col) => (
                    <td key={col} className="px-4 py-3 text-sm text-foreground">
                      {col === 'Predicted_Segment' || col.includes('segment') ? (
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getSegmentColor(
                            row[col]
                          )}`}
                        >
                          {row[col]}
                        </span>
                      ) : (
                        <span title={String(row[col])} className="inline-block max-w-xs">
                          {truncateText(row[col])}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4">
          <div className="text-sm text-muted-foreground">
            Showing {startIdx + 1} to {Math.min(startIdx + ITEMS_PER_PAGE, data.length)} of {data.length} results
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 hover:bg-muted rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === page
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted text-foreground'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 hover:bg-muted rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
