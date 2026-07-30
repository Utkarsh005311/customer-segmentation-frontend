'use client';

import { Download, Check } from 'lucide-react';
import { useState } from 'react';

interface DownloadButtonProps {
  data: { [key: string]: string | number }[];
  filename?: string;
}

export function DownloadButton({ data, filename = 'customer-segments.csv' }: DownloadButtonProps) {
  const [isDownloaded, setIsDownloaded] = useState(false);

  const downloadCSV = () => {
    if (data.length === 0) return;

    // Get headers from first row
    const headers = Object.keys(data[0]);

    // Create CSV content
    const csvContent = [
      headers.join(','),
      ...data.map((row) =>
        headers
          .map((header) => {
            const value = row[header];
            // Escape quotes and wrap in quotes if contains comma or quotes
            const stringValue = String(value);
            if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
              return `"${stringValue.replace(/"/g, '""')}"`;
            }
            return stringValue;
          })
          .join(',')
      ),
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setIsDownloaded(true);
    setTimeout(() => setIsDownloaded(false), 2000);
  };

  return (
    <button
      onClick={downloadCSV}
      disabled={data.length === 0}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
        isDownloaded
          ? 'bg-green-500 text-white'
          : 'bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95'
      } disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {isDownloaded ? (
        <>
          <Check className="w-5 h-5" />
          Downloaded
        </>
      ) : (
        <>
          <Download className="w-5 h-5" />
          Download Predictions
        </>
      )}
    </button>
  );
}
