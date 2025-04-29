export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="text-center space-y-6 max-w-md">
        {/* 404 Icon */}
        <div className="flex justify-center">
          <svg
            className="w-24 h-24 text-blue-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* 404 Message */}
        <div className="space-y-3">
          <h1 className="text-6xl font-bold text-blue-600">404</h1>
          <h2 className="text-3xl font-bold text-gray-900">Page Not Found</h2>
          <p className="text-gray-600">
            Oops! The page you`&apos;re looking for doesn`&apos;t exist or has
            been moved.
          </p>
        </div>

        {/* Action Button */}
        <div className="flex justify-center">
          <a
            href="/"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Back to Home
          </a>
        </div>

        {/* Additional Help */}
        <div className="text-sm text-gray-500">
          <p>
            If you believe this is a mistake, please contact our support team.
          </p>
        </div>
      </div>
    </div>
  );
}
