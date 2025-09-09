import React from 'react';
import style from './Button.module.css';

const Button = () => {
  return (
    <div className='flex gap-4'>
      <button className={`${style.mybutton} ${style.primary}`}>
        My Primary Button
      </button>
      <button className={`${style.mybutton} ${style.secondary}`}>
        My Secondary Button
      </button>
    </div>
  );
};

export default Button;
