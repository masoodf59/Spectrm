import React, { memo, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import PublicHeader from '@/layouts/features/PublicHeader';
import PublicFooter from '@/layouts/features/PublicFooter';
import PageLoader from '@/components/ui/PageLoader';

const PublicLayout: React.FC = memo(() => {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <PublicFooter />
    </div>
  );
});

export default PublicLayout;

