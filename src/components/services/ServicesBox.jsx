import React from 'react'
import { AiFillLayout } from 'react-icons/ai'
import { MdDescription } from 'react-icons/md'

const Services = [
    {
        name: "UX researsh",
        description:
        `Lorem ipsum dolor sit amet consectetur 
        adipisicing elit. Quidem, iusto!`,
        image: `images/feature-testimonial-thumb.jpg`,
        icon: <AiFillLayout className='text-4xl' />,
        bgColor: "bg-blue-500/70",

    },
    {
        name: "Web App",
        description:
        `Lorem ipsum dolor sit amet consectetur 
        adipisicing elit. Quidem, iusto!`,
        image: `images/iphone-ipad.jpg`,
        icon: <AiFillLayout className='text-4xl' />,
        bgColor: "bg-pink-700/70",

    },
    {
        name: "App Development",
        description:
        `Lorem ipsum dolor sit amet consectetur 
        adipisicing elit. Quidem, iusto!`,
        image: `images/feature-new-01.jpg`,
        icon: <AiFillLayout className='text-4xl' />,
        bgColor: "bg-yellow-700/70",

    },
  
    {
        name: "Security",
        description:
        `Lorem ipsum dolor sit amet consectetur 
        adipisicing elit. Quidem, iusto!`,
        image: `images/iphone-ipad.jpg`,
        icon: <AiFillLayout className='text-4xl' />,
        bgColor: "bg-orange-500/70",

    },

]

const ServicesBox = () => {
  return <section id='services' className='my-10 container'>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
            {Services.map(({name, description, image, icon, bgColor}) => (
                <div 
                key={name}
                style={{backgroundImage: `url(${image})`}}
                className= {` ${bgColor}
                rounded-xl text-white ] bg-cover 
                bg-center bg-no-repeat  bg-blend-overlay`}
                >
                    <div className='p-3 md:p-16 
                    backdrop-blur-sm space-y-3 rounded-xl 
                    '>
                        {icon}
                        <h1 className='text-2xl font-bold'>{name}</h1>
                        <p>{description}</p>
                    </div>
                </div>
                
            ))}
        </div>
  
  </section>
  
}

export default ServicesBox