import React from 'react';

const header = () => {
  return (
    <header className='bg-blue-400 text-white items-center justify-center flex flex-col gap-4'>
      <h1 className='text-4xl font-bold'>Welcome to My Website</h1>
      <nav className='flex gap-4'>
        <a href='#'>Home</a>
        <a href='#'>About</a>
        <a href='#'>Contact</a>
      </nav>
    </header>
  );
};

export default header;
