'use client';

import { useState, useRef } from 'react';
import { CSVUpload } from '@/components/csv-upload';
import { HeroSection } from '@/components/hero-section';
import { LoadingAnimation } from '@/components/loading-animation';
import { ResultsTable } from '@/components/results-table';
import { StatsCards } from '@/components/stats-cards';
import { SegmentDistribution } from '@/components/segment-distribution';
import { DownloadButton } from '@/components/download-button';
import { Zap, RefreshCw } from 'lucide-react';

interface ProcessedData {
  predictions: { [key: string]: string | number }[];
  stats: {
    totalCustomers: number;
    totalSegments: number;
    avgConfidence: number;
    processingTime: string;
  };
  segmentDistribution: { [key: string]: number };
}

const segmentNames = ['High-Value Loyalists', 'Growth Potential', 'At-Risk Customers', 'New Opportunities'];

function generateMockPredictions(csvData: string): ProcessedData {
  const lines = csvData.trim().split('\n');
  const headers = lines[0].split(',').map((h) => h.trim());

  const predictions = lines.slice(1).map((line, idx) => {
    const values = line.split(',').map((v) => v.trim());
    const row: { [key: string]: string | number } = {};

    headers.forEach((header, i) => {
      const value = values[i];
      row[header] = isNaN(Number(value)) ? value : Number(value);
    });

    // Generate mock segment prediction
    const segment = Math.floor(Math.random() * 4);
    const confidence = Math.floor(Math.random() * 30 + 70);

    row['Predicted_Segment'] = segmentNames[segment];
    row['Confidence'] = confidence;

    return row;
  });

  // Calculate distribution
  const distribution: { [key: string]: number } = {};
  segmentNames.forEach((name) => {
    distribution[name] = predictions.filter((p) => p.Predicted_Segment === name).length;
  });

  // Calculate average confidence
  const avgConfidence =
    predictions.reduce((sum, p) => sum + (p.Confidence as number), 0) / predictions.length;

  return {
    predictions,
    stats: {
      totalCustomers: predictions.length,
      totalSegments: 4,
      avgConfidence,
      processingTime: `${Math.random() * 2 + 0.5}s`,
    },
    segmentDistribution: distribution,
  };
}

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<ProcessedData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setError(null);
  };
  const handlePredictSegments = async () => {
    if (!file) return;

    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "https://customer-segmentation-backend-q25f.onrender.com/predict",
        {
          method: "POST",
          body: formData,
        });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.detail || "Prediction failed");
      }

      const data = await response.json();

      setResults(data);

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setIsLoading(false);
    }
  };
  const handleReset = () => {
    setFile(null);
    setResults(null);
    setError(null);
  };

  const resultColumns = results
    ? Object.keys(results.predictions[0]).filter((col) => !col.startsWith('_'))
    : [];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection />

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-12 md:py-16">
        {/* Upload Section */}
        {!results && (
          <div className="space-y-8 fade-in">
            <div className="space-y-4">
              <CSVUpload onFileSelect={handleFileSelect} isLoading={isLoading} />

              {error && (
                <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handlePredictSegments}
                  disabled={!file || isLoading}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-primary-foreground bg-primary hover:bg-primary/90 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                >
                  <Zap className="w-5 h-5" />
                  {isLoading ? 'Processing...' : 'Predict Segments'}
                </button>

                {file && (
                  <button
                    onClick={handleReset}
                    disabled={isLoading}
                    className="px-6 py-3 rounded-lg font-semibold text-foreground bg-muted hover:bg-muted/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Loading Animation */}
            {isLoading && <LoadingAnimation />}
          </div>
        )}

        {/* Results Section */}
        {results && !isLoading && (
          <div ref={resultsRef} className="space-y-8 fade-in">
            {/* Results Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-border">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Segmentation Results
                </h2>
                <p className="text-muted-foreground">
                  Analysis complete. {results.stats.totalCustomers} customers segmented into{' '}
                  {results.stats.totalSegments} distinct groups
                </p>
              </div>

              <div className="flex gap-3">
                <DownloadButton data={results.predictions} />
                <button
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-foreground bg-muted hover:bg-muted/80 transition-colors"
                >
                  <RefreshCw className="w-5 h-5" />
                  New Analysis
                </button>
              </div>
            </div>

            {/* Statistics */}
            <StatsCards stats={results.stats} />

            {/* Charts and Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <SegmentDistribution data={results.segmentDistribution} />
              </div>

              {/* Quick Summary */}
              <div className="scale-in bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Summary</h3>

                <div className="space-y-4">
                  {Object.entries(results.segmentDistribution).map(([segment, count], idx) => {
                    const percentage = (count / results.stats.totalCustomers) * 100;
                    return (
                      <div key={segment} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-foreground">{segment}</p>
                          <p className="text-xs text-muted-foreground">
                            {count} customers ({percentage.toFixed(1)}%)
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Data Table */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Customer Predictions</h3>
              <ResultsTable data={results.predictions} columns={resultColumns} />
            </div>
          </div>
        )}

        {/* Empty State Message */}
        {!results && !isLoading && !file && (
          <div className="text-center py-12 fade-in">
            <p className="text-muted-foreground">
              Upload a CSV file to get started with customer segmentation analysis
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8 md:py-12 px-4 md:px-8 mt-12 md:mt-16">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left mb-8">
            <div>
              <h4 className="font-semibold text-foreground mb-2">About</h4>
              <p className="text-sm text-muted-foreground">
                Advanced AI-powered platform for customer segmentation analysis
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Features</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Fast processing</li>
                <li>Privacy-focused</li>
                <li>Actionable insights</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">For Capstone</h4>
              <p className="text-sm text-muted-foreground">
                Production-ready ML application demonstrating customer segmentation
              </p>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2026 Customer Segmentation AI. Built with Next.js and AI.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
