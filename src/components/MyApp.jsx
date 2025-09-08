import React, { useState } from 'react';
import Modal from './Modal';

const MyApp = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleOnClose = () => setIsOpen(false);
  return (
    <div className='flex flex-col gap-4'>
      <p>This is my app</p>
      <button onClick={() => setIsOpen(true)}>Open modal</button>
      <Modal isOpen={isOpen} onClose={handleOnClose}>
        <h2 className='text-black text-xl font-semibold'>Modal Content</h2>
        <p className='text-black'>
          This content is rendered outside the App component!
        </p>
      </Modal>
    </div>
  );
};

export default MyApp;
