"use client";
import React, { useState, useEffect } from "react";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import Card from "@/components/Card/Card";
import ProductTable from "./components/ProductTable";
import dynamic from 'next/dynamic';
import { Sun, Moon } from "lucide-react";
import { Metric } from "@/types/products";
import { generateMetrics } from "@/lib/DataGenerator";
const BarChart = dynamic(() => import('@/components/BarChart'));
const PieChart = dynamic(() => import('@/components/PieChart'))


const DashboardScreen = () => {
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setMetrics(generateMetrics());
      setLoading(false);
    }, 1500);

  }, []);


  if (loading) {
    return <LoadingSkeleton />;
  }

  return (
    <div className={`min-h-screen ${theme === 'light' ? ' bg-gradient-to-br' : 'bg-gray-900'}  from-gray-50 to-gray-100 p-4 md:p-8`}>
      <header className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className={`text-2xl md:text-3xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-gray-200'}`}>
              Business Dashboard
            </h1>
            <p className={`${theme === 'light' ? 'text-gray-600' : 'text-gray-300'} mt-1`}>
              Key performance indicators and metrics
            </p>
          </div>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={`relative w-14 h-8 rounded-full p-1 transition-colors duration-300 focus:outline-none ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
              }`}
            aria-label="Toggle Dark Mode"
          >
            <div
              className={`absolute w-6 h-6 top-1 rounded-full flex items-center justify-center transition-transform duration-300 ${theme === 'dark'
                  ? 'translate-x-6 bg-gray-800 text-yellow-300'
                  : 'translate-x-0 bg-white text-gray-700'
                }`}
            >
              {theme === 'dark' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </div>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric) => (
          <Card key={metric.id} {...metric} theme={theme} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className={`text-lg font-semibold ${theme === 'light' ? 'text-gray-800' : 'text-gray-200'}`}>
              Stock Overview
            </h2>
          </div>
          <div className=" bg-gradient-to-b from-blue-50 to-white rounded-xl flex flex-col items-center justify-center">
            <BarChart theme={theme} />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className={`text-lg font-semibold ${theme === 'light' ? 'text-gray-800' : 'text-gray-200'}`}>
              Categories
            </h2>
          </div>
          <div className=" bg-gradient-to-b from-green-50 to-white rounded-xl flex flex-col items-center justify-center">
            <PieChart theme={theme} />
          </div>
        </div>
      </div>
      <ProductTable theme={theme} />
    </div>
  );
};

export default DashboardScreen;
