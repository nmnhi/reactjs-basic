import React, { useState } from 'react';

function Form() {
  const [name, setName] = useState('');

  const handleOnChange = (e) => {
    setName(e.target.value);
    console.log(`Name changed to ${name}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault(); //keep current value to not clear after submit
    alert(name);
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor='username'>Enter your name</label>
        <input
          type='text'
          name='username'
          id='username'
          value={name}
          onChange={handleOnChange}
        />
        <button type='submit'>Submit</button>
      </form>
    </div>
  );
}

export default Form;
