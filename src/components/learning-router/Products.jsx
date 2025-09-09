import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const navLinkClassed = ({ isActive }) =>
  isActive
    ? 'text-blue-600 font-bold underline'
    : 'text-gray-700 hover:text-blue-400';

const Products = () => {
  return (
    <div className='p-6 flex flex-col gap-6'>
      <h1>Products page</h1>
      <nav className='flex bg-amber-100 gap-6 p-4'>
        <NavLink to='/products/car' className={navLinkClassed}>
          Cars
        </NavLink>
        <NavLink to='/products/bike' className={navLinkClassed}>
          Bikes
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
};

export default Products;
