import React, { useEffect, useState } from 'react';

const Timer = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000);
  });

  return (
    <div className='w-full h-full flex items-center justify-center text-3xl font-bold bg-amber-50 text-green-500'>
      Render time {count}
    </div>
  );
};

export default Timer;
