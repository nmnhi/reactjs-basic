import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const navLinkClasses = ({ isActive }) =>
  isActive
    ? 'text-blue-600 underline font-bold'
    : 'text-gray-500 hover:text-blue-400';
const Contact = () => {
  return (
    <div className='p-6'>
      <h2>Contact page</h2>
      <nav className='bg-amber-100 p-3 flex gap-4'>
        <NavLink to='/contact/nmnhi' className={navLinkClasses}>
          Nguyen Minh Nhi
        </NavLink>
        <NavLink to='/contact/phd' className={navLinkClasses}>
          Phan Hai Dang
        </NavLink>
        <NavLink to='/contact/pvh' className={navLinkClasses}>
          Pham Van Huy
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
};

export default Contact;
