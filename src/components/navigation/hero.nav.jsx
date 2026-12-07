import react from 'react'
import AsciiBackground from '../svg/asciibg.svg.jsx'
import Icon from '../svg/github.svg.jsx'
import "../../index.css"
const Hero = () => {

    return (
        <>
            <div className='h-auto hero-container grid grid-cols-3 gap-5 p-5 relative'>
                <AsciiBackground />
                {/* navbar */}
                    <div className='col-span-full h-auto flex justify-end-safe'>
                        <button className="group group-hover:before:duration-500 group-hover:after:duration-500 after:duration-500 hover:border-red-600 hover:before:[box-shadow:20px_20px_20px_30px_#00000c62] duration-500 before:duration-500 hover:duration-500 underline underline-offset-2 hover:after:-right-8 hover:before:right-12 hover:before:-bottom-8 hover:before:blur hover:underline hover:underline-offset-4 origin-left hover:decoration-2 hover:text-white-300 relative bg-transparent h-10 w-40 flex justify-start items-center border text-left p-3 text-gray-50 text-base font-bold rounded-lg overflow-hidden before:absolute before:w-12 before:h-12 before:content[''] before:right-1 before:top-1 before:z-2 after:z-5 before:bg-pink-900 before:rounded-full before:blur-lg after:absolute  after:w-20 after:h-20 after:content[''] after:bg-red-500 after:right-8 after:top-3 after:rounded-full after:blur-lg cursor-pointer">
                            <Icon /> &nbsp;<a className='z-10' href='https://github.com/aAmareus'>Github</a>
                        </button>
                    </div>
                {/* Left side */}
                    <div className="left-col flex flex-col justify-center items-center col-span-1">
                        <img src="/aAmareus_Github_profile.png" alt="Profile Image" className="rounded-full w-48 h-48 object-cover scale-130 grayscale-95 opacity-70" />
                        <div className="slider w-full p-5 overflow-hidden whitespace-nowrap">
                            <div className="slider-track flex w-max p-5">
                                <span className='text-2xl font-semibold'>&nbsp;Software Developer&nbsp;&middot;&nbsp;Web Developer&nbsp;&middot;&nbsp;Fullstack&nbsp;&middot;</span>
                                <span className='text-2xl font-semibold'>&nbsp;Software Developer&nbsp;&middot;&nbsp;Web Developer&nbsp;&middot;&nbsp;Fullstack&nbsp;&middot;</span>
                            </div>
                        </div>
                    </div>
                {/* right side */}
                    <div className='col-span-2 flex justify-end items-end p-10 z-5'>
                        <p className='font-mono text-justify text-gray-300 text-lg'>
                            Welcome to my portfolio! I'm a passionate software developer with a strong focus on web development and full-stack solutions. Explore my projects, skills, and experiences as you navigate through my work.
                        </p>
                    </div>
            </div>
        </>
    )
}

export default Hero