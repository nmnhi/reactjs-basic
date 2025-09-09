import React from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import BikeProducts from './BikeProducts';
import CarProducts from './CarProducts';
import Contact from './Contact';
import Home from './Home';
import Info from './Info';
import Products from './Products';

const navLinkStyle = ({ isActive }) => ({
  color: isActive ? '#007bff' : '#333',
  textDecoration: isActive ? 'none' : 'underline',
  fontWeight: isActive ? 'bold' : 'normal',
  padding: '5px 10px'
});

const Nav = () => {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <nav className='flex gap-4 p-4 bg-blue-200 mb-6'>
        <NavLink to='/' style={navLinkStyle}>
          Home
        </NavLink>
        <NavLink to='/products' style={navLinkStyle}>
          Products
        </NavLink>
        <NavLink to='/contact' style={navLinkStyle}>
          Contact
        </NavLink>
      </nav>

      {/* Router */}
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/products' element={<Products />}>
          <Route path='/products/car' element={<CarProducts />}></Route>
          <Route path='/products/bike' element={<BikeProducts />}></Route>
        </Route>
        <Route path='/contact' element={<Contact />}>
          <Route path='/contact/:username' element={<Info />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Nav;
