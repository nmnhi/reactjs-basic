import React, { useState } from 'react';

const Dropdown = () => {
  const [myCar, setMyCar] = useState('');
  return (
    <div>
      <label>Select you car:</label>
      <select
        name='dropdown'
        id='dropdown'
        value={myCar}
        onChange={(e) => setMyCar(e.target.value)}
      >
        <option value='A'>Ford</option>
        <option value='B'>Volvo</option>
        <option value='C'>Toyota</option>
      </select>
    </div>
  );
};

export default Dropdown;
