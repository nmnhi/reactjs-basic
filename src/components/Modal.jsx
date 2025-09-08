import React from 'react';
import { createPortal } from 'react-dom';

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return createPortal(
    <div className='flex top-0 left-0 right-0 bottom-0 bg-transparent fixed justify-center items-center'>
      <div className='bg-white p-5 border rounded-[8px]'>
        {children}
        <button onClick={onClose} className='mt-4'>
          Close
        </button>
      </div>
    </div>,
    document.body
  );
};

export default Modal;
