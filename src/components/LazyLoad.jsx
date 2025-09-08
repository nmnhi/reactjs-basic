import React, { lazy, Suspense } from 'react';

const Header = lazy(() => import('./header'));
const Sidebar = lazy(() => import('./Sidebar'));
const Content = lazy(() => import('./Content'));

const LazyLoad = () => {
  return (
    <Suspense fallback={<div>Loading components...</div>}>
      <Header />
      <div className='flex gap-6 p-6'>
        <Sidebar />
        <Content />
      </div>
    </Suspense>
  );
};

export default LazyLoad;
