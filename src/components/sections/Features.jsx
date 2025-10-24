import React from 'react';
import { features } from '../../utils/constants';

const Feaures = () => {
  return (
    <section className="m-auto max-w-[90rem] px-4 pb-16 sm:pb-18 md:pb-20 lg:pb-24 pt-14 md:pt-32 lg:pt-34 sm:px-8 md:px-16 xl:px-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-16">
        <div className="mx-w-[90%] sm:max-w-[80%] md:max-w-[75%] lg:max-w-[65%]">
          <h3 className="text-[2rem]/[2.5rem] md:text-5xl/[3rem] lg:text-[3.5rem]/[4rem] mb-4 font-bold tracking-tight">Why become a creator?</h3>
          <p className="sm:text-lg/[1.75rem] tracking-tight font-normal mb-10">Engage with your supporters and subscribers to sell your skills, knowledge and passions</p>
          <button className="bg-primary-500 px-8 py-4 rounded-2xl text-white text-sm lg:text-lg/7 hover:bg-accent-500 transition-all duration-150 cursor-pointer
           hover:scale-x-105 origin-center
          ">Become a creator</button>
        </div>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-12 place-items-center sm:place-items-start sm:gap-y-20 sm:grid-cols-2">
          {features.map(
            ({id, name, description, icon})=>(
              <li key={id} className="tracking-tight flex flex-col items-center w-[70%] md:w-[80%] xl:w-5/6 sm:items-start">
                <img src={icon} alt={name} className="mb-6 w-30 h-30"/>
                <h4 className="text-2xl/[2rem] font-bold  mb-2 text-center sm:text-start">{name}</h4>
                <p className="text-lg/[1.75rem] text-center sm:text-start">{description}</p>
              </li>
            )
          )}
        </ul>
      </div>
    </section>
  )
}

export default Feaures