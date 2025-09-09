import React from 'react';

const BikeProducts = () => {
  return (
    <div className='flex flex-col gap-4'>
      <h2 className='text-2xl font-semibold'>Bikes</h2>
      <ul className='bg-green-200 rounded-2xl px-4 py-2'>
        <li>Yamaha</li>
        <li>Honda</li>
        <li>Suzuki</li>
      </ul>
    </div>
  );
};

export default BikeProducts;
