import 'react'
import '../../index.css'
const timelapse = [
    {
        step: 1,
        title: "Discovering the World of Programming",
        description: "My journy in this world started with a curiosity when I was young, exploring the basics"
    },
    {
        step: 2,
        title: "Learning and Exploring",
        description: "I made my very first web page, with help of some friends and online resources, I started to learn HTML and CSS basics."
    },
    {
        step: 3,
        title: "Inscription in a Computer Science Program",
        description: "I decided to pursue a formal education in 'Ingeniería en Computación e Informática' at the National University Andrés Bello (UNAB), where I gained a solid foundation in programming and computer science principles."
    },
    {
        step: 4,
        title: "Gaining practical experience",
        description: `During my studies, I had the opportunity to participate in various projects, which allowed me to apply my knowledge in real-world scenarios. 
        I also participated in international events, like the 'CoreSolver Industry Sprint'. A hackathon where I was mentor with professors of the campus and an invitated professor of Arizona State University, and organizer, of the event.
        The Google Dev Fest, and also te AWS Builder Group in the campus.
        `
    }
]

const TimeLapse = () => {

    return (
        <>
            <div className='h-auto timelapse-container p-5 relative timelapse'>

                <div className='flex items-end'><h1 className='text-3xl font-bold font-mono'>// My career</h1> <span className='text-lg font-mono'> &nbsp;&nbsp;from the starts to who i am now</span></div>
                
                {timelapse.map((item, index) => (
                    <div className="w-full grid grid-cols-4 gap-10 p-10" key={item.step}>
                        <div className='col-span-1 h-20'>
                            <h2 className={`text-2xl font-semibold border-white border-2 w-10 h-10 rounded-full flex justify-center items-center step relative before:absolute before:w-px before:h-30.5 before:top-full before:bg-white ${index === timelapse.length -1 ? 'before:hidden' : ''}`}>{item.step}</h2>
                        </div>
                        <div className='col-span-3 h-20 flex flex-col gap-2'>
                            <h3 className='text-xl font-medium'>{item.title}</h3>
                            <p className=''>{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default TimeLapse