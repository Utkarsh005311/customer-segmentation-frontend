'use client';

interface SegmentDistributionProps {
  data: {
    [key: string]: number;
  };
}

export function SegmentDistribution({ data }: SegmentDistributionProps) {
  const total = Object.values(data).reduce((a, b) => a + b, 0);
  const colors = [
    'bg-blue-500',
    'bg-purple-500',
    'bg-indigo-500',
    'bg-cyan-500',
    'bg-pink-500',
    'bg-emerald-500',
  ];

  const entries = Object.entries(data);

  return (
    <div className="slide-up bg-card border border-border rounded-xl p-6">
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-foreground mb-2">Segment Distribution</h3>
        <p className="text-sm text-muted-foreground">Customer distribution across identified segments</p>
      </div>

      <div className="space-y-6">
        {entries.map(([segment, count], idx) => {
          const percentage = (count / total) * 100;
          const color = colors[idx % colors.length];

          return (
            <div key={segment} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{segment}</span>
                <span className="text-sm font-semibold text-primary">{percentage.toFixed(1)}%</span>
              </div>

              <div className="w-full h-8 bg-muted rounded-lg overflow-hidden border border-border">
                <div
                  className={`h-full ${color} transition-all duration-1000 ease-out flex items-center justify-end pr-3`}
                  style={{ width: `${percentage}%` }}
                >
                  {percentage > 10 && (
                    <span className="text-xs font-semibold text-white">{count} customers</span>
                  )}
                </div>
              </div>

              {percentage <= 10 && (
                <p className="text-xs text-muted-foreground">{count} customers</p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-4">
        {entries.map(([segment, count], idx) => (
          <div key={segment} className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${colors[idx % colors.length]}`} />
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground truncate">{segment}</p>
              <p className="text-sm font-semibold text-foreground">{count}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
