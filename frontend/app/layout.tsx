import "./globals.css";
import ThemeToggle from "../components/ui/ThemeToggle";

export const metadata = {
  title: "Metrics Dashboard",
  description: "A modern, responsive metrics dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        {/* Main container with improved max-width constraint */}
        <main className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 max-w-7xl">
          <header className="mb-8 flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-800">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Dashboard
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Real-time analytics and status monitoring
              </p>
            </div>
            <ThemeToggle />
          </header>
          {children}

          {/* Adding a subtle footer */}
          <footer className="mt-16 pt-6 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500 dark:text-gray-400">
            <p>© {new Date().getFullYear()} Metrics Dashboard</p>
          </footer>
        </main>
      </body>
    </html>
  );
}
