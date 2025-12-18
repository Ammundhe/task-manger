import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { PieChart as PieChartIcon } from 'lucide-react';
import { getTaskStatistics } from '../services/api';
import type { TaskStatistics } from '../types';
import PieChart from './chart/PieChart';
import type { PieChartDataPoint } from './chart/PieChart';

interface StatusBreakdownItem {
  status: string;
  count: number;
}

interface PriorityBreakdownItem {
  priority: string;
  count: number;
}

interface StatisticsData {
  total_tasks: number;
  recent_tasks: number;
  status_breakdown: StatusBreakdownItem[];
  priority_breakdown: PriorityBreakdownItem[];
}

function DataVisualization() {
  const [statistics, setStatistics] = useState<StatisticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      const data = await getTaskStatistics();
      const transformedData: StatisticsData = {
        total_tasks: data.total_tasks,
        recent_tasks: data.tasks_last_7_days,
        status_breakdown: Object.entries(data.status_breakdown).map(([status, count]) => ({
          status,
          count: count as number,
        })),
        priority_breakdown: Object.entries(data.priority_breakdown).map(([priority, count]) => ({
          priority,
          count: count as number,
        })),
      };
      setStatistics(transformedData);
    } catch (err) {
      console.error('Failed to load statistics:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Card className="mt-12 backdrop-blur-xl bg-white dark:bg-card/60 border-2 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
              <PieChartIcon className="h-5 w-5 text-white" />
            </div>
            Task Statistics & Data Visualization
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-muted-foreground font-medium">Loading statistics...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!statistics) {
    return null;
  }

  // Prepare status data for ApexCharts
  const statusChartData: PieChartDataPoint[] = statistics.status_breakdown.map((item) => ({
    label: item.status.replace('_', ' ').toUpperCase(),
    value: item.count,
  }));

  // Prepare priority data for ApexCharts
  const priorityChartData: PieChartDataPoint[] = statistics.priority_breakdown.map((item) => ({
    label: item.priority.toUpperCase(),
    value: item.count,
  }));

  return (
    <Card className="mt-12">
      <CardHeader className="pb-8">
        <CardTitle className="flex items-center gap-3 text-3xl font-bold">
          <div className="p-3 rounded-2xl bg-linear-to-br from-purple-500 to-indigo-600">
            <PieChartIcon className="h-7 w-7 text-white" />
          </div>
          Task Statistics & Data Visualization
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <Card className="backdrop-blur-sm bg-linear-to-br from-purple-500/10 to-indigo-500/10 border-2 border-purple-500/30 hover:border-purple-500/50 transition-colors duration-300">
            <CardContent className="p-8">
              <div className="text-6xl font-black bg-linear-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-3">
                {statistics.total_tasks}
              </div>
              <p className="text-muted-foreground font-semibold text-base">Total Tasks</p>
            </CardContent>
          </Card>
          <Card className="backdrop-blur-sm bg-linear-to-br from-indigo-500/10 to-violet-500/10 border-2 border-indigo-500/30 hover:border-indigo-500/50 transition-colors duration-300">
            <CardContent className="p-8">
              <div className="text-6xl font-black bg-linear-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent mb-3">
                {statistics.recent_tasks}
              </div>
              <p className="text-muted-foreground font-semibold text-base">Tasks Created (Last 7 days)</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader className="pb-4 border-b border-border/50">
              <CardTitle className="flex items-center gap-3 text-xl font-bold">
                <div className="p-2.5 rounded-xl bg-linear-to-br from-purple-500 to-indigo-600">
                  <PieChartIcon className="h-5 w-5 text-white" />
                </div>
                Tasks by Status
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-8 pb-6">
              <PieChart
                data={statusChartData}
                config={{
                  chartType: 'donut',
                  colors: ['#a855f7', '#8b5cf6', '#7c3aed'],
                  height: 350,
                  showTotal: true,
                  totalLabel: 'Total Tasks',
                }}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-4 border-b border-border/50">
              <CardTitle className="flex items-center gap-3 text-xl font-bold">
                <div className="p-2.5 rounded-xl bg-linear-to-br from-indigo-600 to-violet-600">
                  <PieChartIcon className="h-5 w-5 text-white" />
                </div>
                Tasks by Priority
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-8 pb-6">
              <PieChart
                data={priorityChartData}
                config={{
                  chartType: 'donut',
                  colors: ['#22c55e', '#fb923c', '#ef4444'],
                  height: 350,
                  showTotal: true,
                  totalLabel: 'Total Tasks',
                }}
              />
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
}

export default DataVisualization;
