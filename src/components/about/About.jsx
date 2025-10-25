import React from 'react'

const About = () => {
  return (
    <>
        <section
        id='about'
        className='bg-white dark:bg-slate-800 
        dark:text-white py-20'>
            <div className='container md:w-[70%]'>
                <div className='grid items-center gap-4 
                    grid-cols-1 sm:grid-cols-2
                    '>
                    <div className='relative font-bold '>
                       <div className='text-center text-6xl xl:text-8xl font-bold
                       text-black/5 dark:text-gray-700
                       '>
                            ABOUT 
                       </div>
                       <h1 className='absolute top-1/2 left-1/2
                       -translate-x-1/2 -translate-y-1/2 text-3xl md:text-4xl
                       '>About Me</h1>
                    </div>    
                    <div className='text-slate-500 '>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nobis, excepturi! ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis, accusantium.</p>    
                        <br />
                        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quasi, quis.</p>
                        <a href="#" 
                        className='primary-btn 
                        inline-block my-6 mr-6 
                        ' >
                            {"  "}
                         Download Resme</a>
                        <a href="tel:+123456789" 
                        className='outline-btn 
                        inline-block my-6 mr-6 
                        ' >
                            {"  "}
                         Contact</a>
                    </div>    

                </div>

            </div>
        </section>
    </>
  );
};

export default About