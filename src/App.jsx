import react from 'react'
import Hero from "./components/navigation/hero.nav.jsx"
import TimeLapse from "./components/navigation/timelapse.nav.jsx"
import './App.css'

function App() {

  return (
    <>
      <div className='max-w-dvw h-dvh max-h-dvh'>
        <div className='bg-transparent'>
          <Hero />
          <TimeLapse />
        </div>
      </div>
    </>
  )
}

export default App
