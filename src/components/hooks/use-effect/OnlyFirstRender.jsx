import React, { useEffect, useState } from 'react';

const OnlyFirstRender = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000);
  }, []);
  return <div>I have render {count} times</div>;
};

export default OnlyFirstRender;
