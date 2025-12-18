// src/components/chart/PieChart.tsx
import { FC, useMemo } from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

/**
 * Represents a single data point in the pie/donut chart
 */
export interface PieChartDataPoint {
  /** Label for the data segment */
  label: string;
  /** Value for the data segment */
  value: number;
  /** Optional custom color for this segment */
  color?: string;
}

/**
 * Configuration for customizing chart appearance
 */
export interface PieChartConfig {
  /** Chart type: 'pie' | 'donut' (default: 'donut') */
  chartType?: "pie" | "donut";
  /** Array of colors for segments (default: blue, purple, pink, orange gradient) */
  colors?: string[];
  /** Chart height in pixels (default: 320) */
  height?: number;
  /** Donut hole size as percentage (default: 70) */
  donutSize?: string;
  /** Show data labels on segments (default: true) */
  showDataLabels?: boolean;
  /** Show legend (default: true) */
  showLegend?: boolean;
  /** Legend position: 'top' | 'right' | 'bottom' | 'left' (default: 'bottom') */
  legendPosition?: "top" | "right" | "bottom" | "left";
  /** Enable chart animations (default: true) */
  animate?: boolean;
  /** Show total in center (donut only, default: true) */
  showTotal?: boolean;
  /** Custom total label (default: 'Total') */
  totalLabel?: string;
  /** Enable chart toolbar with download options (default: false) */
  showToolbar?: boolean;
  /** Data label formatter function */
  dataLabelFormatter?: (val: number) => string;
}

/**
 * Props for the PieChart component
 */
export interface PieChartProps {
  /** Array of data points to display */
  data: PieChartDataPoint[];
  /** Chart configuration options */
  config?: PieChartConfig;
  /** Additional CSS class names */
  className?: string;
}

const PieChart: FC<PieChartProps> = ({
  data = [],
  config = {},
  className = "",
}) => {
  // Use real data from props
  const actualData = data;

  // Extract configuration with defaults
  const {
    chartType = "donut",
    colors = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#06b6d4"],
    height = 320,
    donutSize = "70%",
    showDataLabels = false,
    showLegend = true,
    legendPosition = "bottom",
    animate = true,
    showTotal = true,
    totalLabel = "Total",
    showToolbar = false,
    dataLabelFormatter = (val: number) => `${val.toFixed(1)}%`,
  } = config;

  // Prepare chart data
  const series = useMemo(() => {
    return actualData.map((d) => d.value);
  }, [actualData]);

  const labels = useMemo(() => {
    return actualData.map((d) => d.label);
  }, [actualData]);

  // Use custom colors if provided in data points, otherwise use config colors
  const chartColors = useMemo(() => {
    const hasCustomColors = actualData.some((d) => d.color);
    if (hasCustomColors) {
      return actualData.map((d) => d.color || colors[0]);
    }
    return colors;
  }, [actualData, colors]);

  // Calculate total for display
  const total = useMemo(() => {
    return actualData.reduce((sum, d) => sum + d.value, 0);
  }, [actualData]);

  // ApexCharts options
  const options: ApexOptions = {
    chart: {
      type: chartType,
      height,
      fontFamily: "Inter, sans-serif",
      toolbar: {
        show: showToolbar,
        tools: {
          download: false,
        },
      },
      animations: {
        enabled: animate,
        speed: 800,
        animateGradually: {
          enabled: true,
          delay: 150,
        },
        dynamicAnimation: {
          enabled: true,
          speed: 350,
        },
      },
    },
    labels,
    colors: chartColors,
    legend: {
      show: showLegend,
      position: legendPosition,
      fontSize: "14px",
      fontWeight: 500,
      labels: {
        colors: "#64748b",
      },
      markers: {
        size: 6,
        offsetX: -2,
      },
      itemMargin: {
        horizontal: 12,
        vertical: 8,
      },
      formatter: function (seriesName, opts) {
        const value = opts.w.globals.series[opts.seriesIndex];
        const percentage = ((value / total) * 100).toFixed(1);
        return `${seriesName}: ${percentage}%`;
      },
    },
    dataLabels: {
      enabled: false, // Hide data labels on arc segments
    },
    plotOptions: {
      pie: {
        startAngle: 0,
        endAngle: 360,
        expandOnClick: true,
        offsetX: 0,
        offsetY: 0,
        customScale: 1,
        dataLabels: {
          offset: 0,
          minAngleToShowLabel: 10,
        },
        donut: chartType === "donut" ? {
          size: donutSize,
          background: "transparent",
          labels: {
            show: showTotal,
            name: {
              show: true,
              fontSize: "14px",
              fontWeight: 500,
              color: "#64748b",
              offsetY: -10,
            },
            value: {
              show: true,
              fontSize: "24px",
              fontWeight: 700,
              color: "#1e293b",
              offsetY: 10,
              formatter: function (val) {
                return Number(val).toLocaleString();
              },
            },
            total: {
              show: true,
              label: totalLabel,
              fontSize: "14px",
              fontWeight: 500,
              color: "#64748b",
              formatter: function (w) {
                const total = w.globals.seriesTotals.reduce((a: number, b: number) => a + b, 0);
                return total.toLocaleString();
              },
            },
          },
        } : undefined,
      },
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["#ffffff"],
    },
    tooltip: {
      enabled: true,
      y: {
        formatter: function (val) {
          const percentage = ((val / total) * 100).toFixed(1);
          return `${val} (${percentage}%)`;
        },
      },
      style: {
        fontSize: "14px",
        fontFamily: "Inter, sans-serif",
      },
    },
    responsive: [
      {
        breakpoint: 768,
        options: {
          chart: {
            height: 280,
          },
          legend: {
            position: "bottom",
            fontSize: "12px",
          },
        },
      },
      {
        breakpoint: 480,
        options: {
          chart: {
            height: 250,
          },
          legend: {
            position: "bottom",
            fontSize: "11px",
          },
          dataLabels: {
            enabled: false,
          },
        },
      },
    ],
  };

  return (
    <div className={`w-full ${className}`}>
      {actualData.length === 0 || total === 0 ? (
        <div className="flex items-center justify-center h-64 text-gray-500">
          No data available
        </div>
      ) : (
        <ReactApexChart
          options={options}
          series={series}
          type={chartType}
          height={height}
          width="100%"
        />
      )}
    </div>
  );
};

export default PieChart;
