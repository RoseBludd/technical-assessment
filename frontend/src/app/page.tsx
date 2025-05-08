import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-3xl w-full text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-bold text-primary-600 dark:text-primary-400">
          Metrics Dashboard
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          A modern, responsive dashboard for visualizing real-time and historical data
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4 mt-8">
          <Link 
            href="/dashboard" 
            className="px-8 py-3 text-lg font-medium rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors duration-300"
          >
            View Dashboard
          </Link>
        </div>
        
        <div className="mt-12 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Features</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <li className="flex items-start space-x-2">
              <span className="text-primary-500 font-bold">•</span>
              <span className="text-gray-700 dark:text-gray-300">Real-time data visualization</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary-500 font-bold">•</span>
              <span className="text-gray-700 dark:text-gray-300">Historical data analysis</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary-500 font-bold">•</span>
              <span className="text-gray-700 dark:text-gray-300">Responsive design</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary-500 font-bold">•</span>
              <span className="text-gray-700 dark:text-gray-300">Dark/light mode</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary-500 font-bold">•</span>
              <span className="text-gray-700 dark:text-gray-300">Status indicators</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary-500 font-bold">•</span>
              <span className="text-gray-700 dark:text-gray-300">Search/filter functionality</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
