import 'react'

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

]
const TimeLapse = () => {

    return (
        <>
            <div className='h-auto timelapse-container p-5 relative'>

                <div className='flex items-end'><h1 className='text-3xl font-bold'>My career</h1> <span>&nbsp;&nbsp;from the starts to who i am now</span></div>
                
                {timelapse.map((item) => (
                    <div className="w-full grid grid-cols-4 gap-10 p-10" key={item.step}>
                        <div className='col-span-1 h-32'>
                            <h2 className='text-2xl font-semibold border-white border-2 w-20 h-20 rounded-full flex justify-center items-center step before:w-px before:h-32 bg-white relative'>{item.step}</h2>
                        </div>
                        <div className='col-span-3 h-32 flex flex-col gap-2' key={item.step}>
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