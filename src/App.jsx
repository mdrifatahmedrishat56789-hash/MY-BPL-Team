
import { Suspense } from 'react'
import './App.css'
import Navbar from './Components/Navber/Navbar'
import PlayerCard from './Components/PlayerCard/PlayerCard'
import Hero from './Components/Banner/bannar'

const fetchPlayer = fetch('/public/Player.json').then(res=> res.json())

function App() {

  return (
   <div>
    <Navbar></Navbar>

    <Hero ></Hero>
   <Suspense fallback ={<span className="loading loading-dots loading-xl"></span>
}>
    <PlayerCard fetchPlayer={fetchPlayer}></PlayerCard>
   </Suspense>
   </div>
  )
}

export default App
