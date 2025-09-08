import React, { useState } from 'react';

const Checkbox = () => {
  const [inputs, setInputs] = useState({});

  const handleChange = (event) => {
    const target = event.target;
    const name = target.name;
    const value = target.type === 'checkbox' ? target.checked : target.value;

    setInputs((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = () => {
    alert(
      `${inputs.name} wants a burger with ${inputs.tomato ? 'Tomato' : 'Onion'}`
    );
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Enter your name:</label>
          <input
            type='text'
            name='name'
            value={inputs.name}
            onChange={handleChange}
          />
        </div>
        <div>
          <p>I want a burger with:</p>
          <label>Tomato: </label>
          <input
            type='checkbox'
            name='tomato'
            checked={inputs.tomato}
            onChange={handleChange}
          />

          <label>Onion: </label>
          <input
            type='checkbox'
            name='onion'
            checked={inputs.onion}
            onChange={handleChange}
          />
        </div>
        <button type='submit'>Submit</button>
      </form>
    </div>
  );
};

export default Checkbox;
