'use client';

import { useState } from 'react';
import { Upload, X } from 'lucide-react';

interface CSVUploadProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
}

export function CSVUpload({ onFileSelect, isLoading }: CSVUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const droppedFile = files[0];
      if (droppedFile.type === 'text/csv' || droppedFile.name.endsWith('.csv')) {
        setFile(droppedFile);
        onFileSelect(droppedFile);
      }
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      const selectedFile = files[0];
      if (selectedFile.type === 'text/csv' || selectedFile.name.endsWith('.csv')) {
        setFile(selectedFile);
        onFileSelect(selectedFile);
      }
    }
  };

  const handleClear = () => {
    setFile(null);
  };

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl transition-all duration-300 p-8 md:p-12 text-center ${
          isDragging
            ? 'border-primary bg-primary/5 scale-105'
            : 'border-border bg-card hover:border-primary/50 hover:bg-primary/2'
        } ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}
      >
        <input
          type="file"
          accept=".csv"
          onChange={handleFileInput}
          disabled={isLoading}
          className="hidden"
          id="csv-input"
        />

        <label htmlFor="csv-input" className="cursor-pointer block">
          <div className="flex flex-col items-center gap-3">
            {file ? (
              <>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Drop your CSV file here
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    or click to browse
                  </p>
                </div>
              </>
            )}
          </div>
        </label>

        {file && (
          <button
            onClick={handleClear}
            disabled={isLoading}
            className="absolute top-4 right-4 p-2 hover:bg-destructive/10 rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-destructive" />
          </button>
        )}
      </div>

      <p className="text-xs text-muted-foreground mt-4 text-center">
        Supported format: CSV with customer data (e.g., ID, Age, Income, Purchase History)
      </p>
    </div>
  );
}
