import React from 'react';
import style from './ComposeButton.module.css';

const MyButton = () => {
  return (
    <div className='flex gap-4'>
      <button className={style.primary}>My Primary Button</button>
      <button className={style.secondary}>My Secondary Button</button>
    </div>
  );
};

export default MyButton;
