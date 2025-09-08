import React, { useState } from 'react';

export const Textarea = () => {
  const [myText, setMyText] = useState('');

  return (
    <div>
      <form>
        <label>Write anything you want here:</label>
        <textarea
          name='word'
          id='word'
          value={myText}
          onChange={(event) => setMyText(event.target.value)}
        ></textarea>
      </form>
      <p>Current text: {myText}</p>
    </div>
  );
};
