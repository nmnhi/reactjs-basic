import React from 'react';

function fetchFruitData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(['Apple', 'Banana', 'Cherry']);
    }, 2000);
  });
}

let fruitResource = {
  data: null,
  read() {
    if (this.data !== null) return this.data;
    throw fetchFruitData().then((result) => (this.data = result));
  }
};

const MyFruits = () => {
  const fruits = fruitResource.read();
  return (
    <div className='flex flex-col gap-4'>
      <h2 className='text-2xl font-semibold'>My Favorite Fruits</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
};

export default MyFruits;
