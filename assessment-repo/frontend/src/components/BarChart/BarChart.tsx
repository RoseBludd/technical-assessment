"use client";
import React, { FC } from 'react';
import ReactApexChart from 'react-apexcharts';
import dummyProducts from '@/constant/data';
import { Product } from '@/types/products';

type StockMetric = {
  name: string;
  value: number;
};

type BarChartProps = {
  theme: 'light' | 'dark';
};

const BarChart: FC<BarChartProps> = ({ theme }) => {
  const barColors = [
    '#3B82F6',
    '#10B981',
    '#F59E0B',
    '#EF4444',
    '#8B5CF6',
    '#EC4899',
    '#14B8A6',
    '#F97316',
  ];

  const stockMetrics: StockMetric[] = (dummyProducts as Product[])
    .map((product) => ({
      name: product.name,
      value: product.stock,
    }))
    .filter((product) => product.value < 80);

  const maxStock = Math.max(...stockMetrics.map((m) => m.value), 100);

  const chartOptions: ApexCharts.ApexOptions = {
    chart: {
      id: 'stock-bar-chart',
      toolbar: { show: false },
    },
    xaxis: {
      categories: stockMetrics.map((metric) => metric.name),
      labels: {
        style: { fontSize: '12px', colors: theme === 'light' ? 'black' : 'white' },
      },
    },
    yaxis: {
      min: 0,
      max: Math.ceil(maxStock),
      labels: {
        formatter: (value) => value.toLocaleString(),
        style: { colors: theme === 'light' ? 'black' : 'white' },
      },
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        horizontal: false,
        columnWidth: '55%',
        distributed: true,
      },
    },
    dataLabels: {
      enabled: false,
    },
    colors: barColors.slice(0, stockMetrics.length),
    tooltip: {
      y: {
        formatter: (value) => value.toLocaleString(),
      },
    },
    legend: {
      show: true,             // Show the legend
      position: 'bottom',     // Position it below the chart
      horizontalAlign: 'center',

      markers: {
        width: 12,
        height: 12,
        radius: 4,
      },
      labels: {
        colors: theme === 'light' ? 'black' : 'white'
      },
      itemMargin: {
        horizontal: 10,
        vertical: 5,
      },
    },
  };

  const chartSeries: ApexAxisChartSeries = [
    {
      name: 'Stock',
      data: stockMetrics.map((metric) => metric.value),
    },
  ];

  return (
    <div className={`${theme === 'light' ? 'bg-white' : 'bg-gray-800'}  p-4 rounded-lg shadow w-full`}>
      <h2 className={`text-lg font-semibold mb-4 ${theme === 'light' ? 'text-black' : 'text-gray-200'}`}>Product Stock Overview</h2>
      <div className="w-full ">
        <ReactApexChart
          options={chartOptions}
          series={chartSeries}
          type="bar"
          height={300}
          width="100%"

        />
      </div>
    </div>
  );
};

export default BarChart;
