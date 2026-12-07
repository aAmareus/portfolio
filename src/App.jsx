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
          <p>
            I'm currently developing my portfolio. <br />

            Checkout some projects that i'm working.
          </p>
          <a href="https://casalatina-experience.com">Casa Latina Experience</a>
          <p>Or my <a href="https://github.com/aAmareus">GitHub</a></p>

          <TimeLapse />
        </div>
      </div>
    </>
  )
}

export default App
