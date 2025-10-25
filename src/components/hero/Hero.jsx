import React from 'react';
import personImg from "/images/photo1.png";

const Hero = () => {
  return <>
    <main className='w-full bg-secondary
    dark:bg-gray-900 dark:text-white'>

        <div className='container grid grid-cols-1 
        sm:grid-cols-2 items-center space-y-2 py-12  sm:py-0 sm:h-[600px]'>
            <div className='spacy-y-2 grid justify-items-center 
            sm:justify-items-start 
            '>
                <p className='uppercase'>Hello</p>
                <p className='text-4xl
                md:text-6xl font-bold text-black/80 
                dark:text-white'
                >I'm Mohamed Shabaan</p>
                <p className='text-3xl text-gray-700 dark:text-white'>
                    Freelancer Web & <br /> Frontend 
                    Developer 
                </p>
                <p className='text-black/75  text-gray-70 dark:text-white/70
                text-center sm:text-left
                '>
                   Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto, laborum! 
                </p>
                <a
                 href="mailto:abc@gmailcom"
                 className='inline-block primary-btn !px-6 '
                 >Hire Me</a>
            </div>
        
            {/* image container */}

            <div>
                <img src={personImg} alt="Not Found" 
                className="w-full md:max-w-lg mx-auto"
                />
            </div>

       </div> 
    </main>
  
  </>
  
}

export default Hero