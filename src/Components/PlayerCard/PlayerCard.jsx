import React, { use, useState } from 'react';
import Player from './Player';
import SelectedPlayer from './AvailablePlayers/selectedPlayer';

const PlayerCard = ({fetchPlayer}) => {
    const Players = use(fetchPlayer)
    const [selectedPlayer, setSelectedPlayer] = useState("available")
    console.log(selectedPlayer)
    return (
       <div className='container mx-auto'>

        <div className='flex justify-between items-center my-11'>
            {selectedPlayer ==="available" ? <h1 className='text-3xl font-bold'>Available Players</h1>: <h1 className='text-3xl font-bold'>Selected Player (4/6)</h1>}
            <div>
                <button onClick={()=> setSelectedPlayer("available")} className={`btn ${selectedPlayer === "available" ?" bg-[#E7FE29] font-bold" : "bg-none"}  rounded-r-none rounded-l-xl  text-xl ` }>Available</button>
                <button onClick={()=> setSelectedPlayer("selected")} className={`btn ${selectedPlayer === "selected" ?" bg-[#E7FE29] font-bold" : "bg-none"}  rounded-l-none rounded-r-xl  text-xl` }>Selected (0)</button>

            </div>
        </div>

         {selectedPlayer ==="available" ?< div className='grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-10 mt-12 '>
            {
                Players.map(player=> <Player player={player}></Player>)
            }
        </div>: <SelectedPlayer></SelectedPlayer>}
       </div>
    );
};

export default PlayerCard;
