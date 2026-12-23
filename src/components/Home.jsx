import React from 'react';
import myImage from '../assets/myImage.jpg';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { Link } from 'react-scroll';
import TypeIt from 'typeit-react';

const Home = () => {
  return (
    <div name="Home" className='text-white h-screen w-full bg-gradient-to-b from-black via-black to-gray-800' >
      <div className='max-w-screen-lg h-full mx-auto flex flex-col justify-center items-center px-4 md:flex-row'>
        <div className='flex flex-col justify-center h-full w-full min-w-0 md:w-1/2'>
          {/* left/top content */}
          <h2 className='text-3xl font-bold sm:text-6xl'>
            I'm a 
            <TypeIt
              options={{
                strings: [' Devops Engineer ', '& Web Designer'],
                typeSpeed: 120,
                backSpeed: 140,
                loop: true,
                callback: () => {
                  // Do nothing
                },
              }}
            />
          </h2>

          <p className='text-gray-500 py-4 max-w-md'>
            I have 4 years of experience in web design and enjoy creating
            responsive, user-friendly websites with React, Tailwind CSS, and
            Bootstrap.
          </p>

          <div>
            <Link to='portfolio' smooth duration={500} className='group w-fit px-6 py-3 my-2 flex items-center rounded-md bg-gradient-to-r from-cyan-500 to-blue-500 cursor-pointer'>
              Portfolio
              <span className='group-hover:rotate-90 duration-300'>
                <MdOutlineKeyboardArrowRight size={25} />
              </span>
            </Link>
          </div>
        </div>
        
        {/* right/bottom content */}
        <div className='w-full md:w-1/2 flex justify-center'>
          <img src={myImage} alt="My Profile" className='w-full max-w-[500px] aspect-square object-cover rounded-xl' />
        </div>

      </div>
    </div>
  )
}

export default Home
