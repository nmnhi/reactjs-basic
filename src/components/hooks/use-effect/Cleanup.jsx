import React, { useEffect, useState } from 'react';

const Cleanup = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <div>
      <h1>I have render {count} times</h1>
    </div>
  );
};

export default Cleanup;
