import React, { useEffect, useState } from 'react';

const DependenciesVariable = () => {
  const [count, setCount] = useState(0);
  const [calculation, setCalculation] = useState(0);

  useEffect(() => {
    setCalculation(() => count * 2);
  }, [count]);

  return (
    <div>
      <div>Count: {count}</div>
      <button
        onClick={() => setCount((count) => count + 1)}
        className='bg-blue-300 text-white px-4 py-2 rounded-full'
      >
        +
      </button>
      <div>Calculation {calculation}</div>
    </div>
  );
};

export default DependenciesVariable;
