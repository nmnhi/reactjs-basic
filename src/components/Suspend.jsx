import React, { Suspense } from 'react';
import MyFruits from './Fruits';

const MySuspend = () => {
  return (
    <Suspense fallback={<div>Loading fruits...</div>}>
      <MyFruits />
    </Suspense>
  );
};

export default MySuspend;
