import React from 'react';
import Currency from '../../assets/Currency.png'
import Logo from '../../assets/Group 1.png'
const Navbar = () => {
    return (
        <div className="navbar bg-base-100 shadow-sm container m-auto">
  <div className="navbar-start ml-3">
   
    <img src={Logo} alt="" />
  </div>
 
  <div className="navbar-end gap-3 ">
    <div className='btn'>
      <a className="">0 Coin</a>
    <img src={Currency} alt="" />
    </div>

  </div>
</div>
    );
};

export default Navbar;