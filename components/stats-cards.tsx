'use client';

import { BarChart3, Users, TrendingUp, Activity } from 'lucide-react';

interface StatItem {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}

interface StatsCardsProps {
  stats: {
    totalCustomers: number;
    totalSegments: number;
    avgConfidence: number;
    processingTime: string;
  };
}

export function StatsCards({ stats }: StatsCardsProps) {
  const statItems: StatItem[] = [
    {
      label: 'Total Customers',
      value: stats.totalCustomers.toLocaleString(),
      icon: <Users className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'Segments Found',
      value: stats.totalSegments,
      icon: <BarChart3 className="w-6 h-6" />,
      color: 'from-purple-500 to-purple-600',
    },
    {
      label: 'Avg Confidence',
      value: `${stats.avgConfidence.toFixed(1)}%`,
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      label: 'Processing Time',
      value: stats.processingTime,
      icon: <Activity className="w-6 h-6" />,
      color: 'from-cyan-500 to-cyan-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {statItems.map((stat, idx) => (
        <div
          key={idx}
          className="scale-in bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
          style={{ animationDelay: `${idx * 100}ms` }}
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color} text-white`}>
              {stat.icon}
            </div>
            <div className="text-xs font-medium text-primary animate-pulse">Active</div>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            <p className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
          </div>

          <div className="mt-4 h-1 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" style={{ width: '75%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}
