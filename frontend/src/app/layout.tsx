import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Metrics Dashboard',
  description: 'A modern, responsive dashboard for metrics visualization',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
