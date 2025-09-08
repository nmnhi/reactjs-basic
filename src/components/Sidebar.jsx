import React from 'react';

const Sidebar = () => {
  return (
    <aside className='bg-gray-200 w-[200px] p-5 rounded-2xl'>
      <h2>Categories</h2>
      <ul className='flex flex-col gap-3 mt-4 justify-start'>
        <li>
          <a href='#' className='text-white'>
            Technology
          </a>
        </li>
        <li>
          <a href='#' className='text-white'>
            Science
          </a>
        </li>
        <li>
          <a href='#' className='text-white'>
            Sports
          </a>
        </li>
        <li>
          <a href='#' className='text-white'>
            Entertainment
          </a>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
