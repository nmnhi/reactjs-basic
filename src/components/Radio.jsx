import React, { useState } from 'react';

const Radio = () => {
  const [selectedFruit, setSelectedFruit] = useState('banana');
  const handleChange = (event) => {
    setSelectedFruit(event.target.value);
  };

  const handleSubmit = () => {
    alert(`You selected: ${selectedFruit}`);
  };

  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
      <p>Select your favorite fruit:</p>

      <div className='flex justify-start items-center gap-4'>
        <input
          type='radio'
          value='banana'
          name='fruit'
          checked={selectedFruit === 'banana'}
          onChange={handleChange}
        />
        <label>Banana</label>
      </div>

      <div className='flex justify-start items-center gap-4'>
        <input
          type='radio'
          value='apple'
          name='fruit'
          checked={selectedFruit === 'apple'}
          onChange={handleChange}
        />
        <label>Apple</label>
      </div>

      <div className='flex justify-start items-center gap-4'>
        <input
          type='radio'
          value='orange'
          name='fruit'
          checked={selectedFruit === 'orange'}
          onChange={handleChange}
        />
        <label>Orange</label>
      </div>
      <button type='submit'>Submit</button>
    </form>
  );
};

export default Radio;
