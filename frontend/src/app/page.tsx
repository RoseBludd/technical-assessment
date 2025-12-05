import { Suspense } from 'react';
import Dashboard from '@/components/Dashboard';
import Loading from '@/components/Loading';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Suspense fallback={<Loading />}>
        <Dashboard />
      </Suspense>
    </main>
  );
}

