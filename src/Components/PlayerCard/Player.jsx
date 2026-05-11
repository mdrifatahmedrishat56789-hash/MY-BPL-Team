import React from 'react';
import { FaFlag, FaUser } from 'react-icons/fa';

const Player = ({player}) => {
    console.log(player)
    return (
        <div className="card bg-base-100 shadow-sm">
  <figure>
    <img className='w-[500px] h-[400px]'
      src={player.image}/>
  </figure>
  <div className="card-body">
    <h2 className="card-title text-2xl"><FaUser></FaUser>{player.name}</h2>
    <div className='flex justify-between items-center'>
        <div className='flex items-center gap-4'>
            <FaFlag className='text-xl'></FaFlag>
            <h2 className=' text-gray-500 text-xl'>{player.country}</h2>
        </div>
        <button className='btn font-bold text-xl'>{player.playerType}</button>
    </div>
      <div className="divider"></div>
    <p className='font-bold  text-xl'>Rating {player.rating}</p>

        <div className='flex justify-between'>
            <h2 className='font-bold text-xl'>{player.battingStyle}</h2>
            <h2 className='text-xl text-gray-500'>{player.bowlingStyle}</h2>
        </div>

    <div className="card-actions justify-between">
        <h2 className='font-bold text-xl'>{player.price}</h2>
      <button className="btn  text-xl">Choose Player</button>
    </div>
  </div>
</div>
    );
};

export default Player;