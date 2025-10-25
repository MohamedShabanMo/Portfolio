import React from 'react';
import { IoMdSearch } from "react-icons/io";

 
const Menu =[
    {
        id: 1,
        name: "Home",
        link:"/#"
    },
    {
        id: 1,
        name: "About",
        link:"/#"
    },
    {
        id: 1,
        name: "Services",
        link:"/#Services" 
    },
    {
        id: 1,
        name: "Product",
        link:"/#"
    },
    {
        id: 1,
        name: "Contact",
        link:"/#" 
    },
];

const Navbar = () => {
  return (
  <div className='shadow-md dark:bg-gray-900 
  dark:text-white duration-200
  relative z-40 
  '>
    {/* upper Navbr */}
    <div className='bg-primary/40 py-2'>
        <div className='container flex 
        justify-between items-center'>
            <div>
                <a href="#" 
                className='font-bold text-primary
                           uppercase text-2xl sm:text-3xl flex gap-2 '>     
                Portfolio</a>
            </div>
            
            {/* Search bar */}
            <div>
                <div className='relative group hidden 
                sm:block
                '>
                    
                    <input 
                    type="text" 
                    placeholder="Search "
                    className="w-[200px] sm:w-[200px]
                    group-hover:w-[300px] 
                    transition-all duration-300 rounded-full border
                    border-gray=300  px-2 py-1
                    focus:outline-none focus:border-1 
                    focus:border-primary
                    "
                    />
                    <IoMdSearch 
                    className='text-gray-500 group-hover:text-primary 
                    absolute top-1/2 -translate-y-1/2 right-3'
                    
                    />
                </div>
            </div>
        </div>
    </div>
    {/* lower Navbar */}
    <div className='flex justify-center'>
        <ul  className='sm:flex hidden items-center
        gap-4 
        '>
            {
                Menu.map((data)=> (
                    <li >
                        <a href={data.link}
                        className='inline-block px-4 
                        hover:text-secondary duration-200'
                        >{data.name}</a>
                    </li>
                ))
            }
        </ul>
    </div>
  </div>
)
}

export default Navbar