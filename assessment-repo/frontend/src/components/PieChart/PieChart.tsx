"use client"
import React,{ FC } from 'react';
import ReactApexChart from 'react-apexcharts';
import dummyProducts from '@/constant/data';
import { ApexOptions } from 'apexcharts';
import { Product } from '@/types/products';


type CategoryMetric = {
  title: string;
  value: number;
};

type PieChartProps = {
  theme: 'light' | 'dark'
}

const PieChart: FC<PieChartProps> = ({theme}) => {
  const categoryCountMap = (dummyProducts as Product[]).reduce<Record<string, number>>((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {});

  const categoryMetrics: CategoryMetric[] = Object.entries(categoryCountMap).map(([category, count]) => ({
    title: category,
    value: count,
  }));

  const chartOptions: ApexOptions = {
  chart: {
    type: 'pie',
    foreColor:theme==='light'?'black':'white'
  },
  labels: categoryMetrics.map(metric => metric.title),
  colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'],
  legend: {
    position: 'bottom',
    show: true,
    labels: {
      colors: '#898ffr',
      useSeriesColors: false,
    },
    itemMargin: {
      horizontal: 10,
      vertical: 5,
    },
  },
  responsive: [{
    breakpoint: 480,
    options: {
      chart: {
        width: 200,
      },
      legend: {
        position: 'bottom',
      },
    },
  }],
};


  const chartSeries: number[] = categoryMetrics.map(metric => metric.value);

  return (
    <div className={`${theme==='light'?'bg-white':'bg-gray-800'} p-4 rounded-lg shadow w-full`}>
      <h2 className={`text-lg font-semibold mb-4 ${theme==='light'?'text-black':'text-gray-200'}`}>Category Distribution</h2>
      <div className={`${theme==='light'?'text-black':'text-white'} apexchart-wrapper w-full`}>
        <ReactApexChart
          options={chartOptions}
          series={chartSeries}
          type="pie"
          height={312}
          width="100%"
        />
      </div>
    </div>
  );
};

export default PieChart;
