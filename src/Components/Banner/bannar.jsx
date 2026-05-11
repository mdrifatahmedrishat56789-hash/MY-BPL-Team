import React from 'react';
import banner from '../../assets/Frame.png'
import Cricket from '../../assets/banner-main.png'


const Hero = () => {
    return (
        <div
  className=" hero  rounded-2xl mt-10  container m-auto"
  style={{
    backgroundImage:
      `url(${banner})`, 
  }}
>
  <div className=" "></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="">
      <div className='flex justify-center'>
        <img src={Cricket} alt="" />
      </div>
      <h1 className="mb-5 mt-5 text-4xl font-bold flex">
       Assemble Your Ultimate Dream 11 Cricket Team
      </h1>
      <h3 className='text-3xl font-bold text-gray-600 mb-6'>Beyond Boundaries Beyond Limits</h3>
      <button className="btn btn-warning text-xl font-bold mb-5">Claim Free Credit</button>
    </div>
  </div>
</div>
    );
};

export default Hero;