import React from 'react'

const CTA = ({setCurrentModal}) => {

  return (
    <section className="max-w-[90rem] m-auto tracking-tight text-white py-16 px-4 sm:px-8 md:px-16 xl:px-24">
      <div className="relative px-4 py-16 sm:px-8 md:px-16 xl:px-24 sm:py-20 md:py-24 xl:py-28 bg-primary-500 rounded-2xl flex flex-col items-center justify-center text-center overflow-hidden">

        <div className=" absolute w-[18%] h-2 bg-accent-500 z-10 top-0"></div>

        <div className="absolute w-32 h-175 bg-gradient-to-b from-white to-transparent blur-2xl rotate-45 left-[25%] -top-[40%] opacity-30"></div>
        <div className="absolute w-32 h-175 bg-gradient-to-b from-white to-transparent blur-2xl rotate-45 right-[25%] -top-[60%] opacity-20"></div>

        <h3 className="text-[2rem]/[2.5rem] sm:text-4xl/[2.5rem] md:text-5xl/[4rem] lg:text-[3.5rem] font-bold mb-4">
          Engage without limits
        </h3>
        <p className="tracking-normal text-lg font-normal">
          Join a growing community and talk directly with your favorite creators
        </p>
        <div className="p-0.5 bg-gradient-to-b from-accent-500 to-accent-200 rounded-2xl mt-10 z-20 hover:scale-x-105 duration-150">
          <button onClick={()=> setCurrentModal("more-information")} 
          className="px-8 py-4 bg-gradient-to-t from-accent-500 to-accent-200 rounded-2xl text-primary-500 font-medium cursor-pointer hover:text-white transition-all duration-150">More Information</button>
        </div>  
      </div>
    </section>
  )
}

export default CTA