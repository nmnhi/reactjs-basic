import React from 'react';

const CarProducts = () => {
  return (
    <div className='flex flex-col gap-4'>
      <h2 className='text-2xl font-semibold'>Cars</h2>
      <ul className='bg-purple-200 rounded-2xl px-4 py-2'>
        <li>Audi</li>
        <li>BMW</li>
        <li>Volvo</li>
      </ul>
    </div>
  );
};

export default CarProducts;
