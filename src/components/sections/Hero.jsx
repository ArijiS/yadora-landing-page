import React from 'react'
import { reviewImgs } from '../../utils/constants';

const Hero = () => {
  return (
    <section className="md:pt-28 md:pb-16   pt-24 pb:8"> 
      <div className=" flex flex-nowrap justify-between md:gap-x-24 lg:gap-x-14">
        <div className="max-w-[50rem]">
          <h1 className="mb-16 sm:mb-4 sm:text-4xl font-bold text-4xl/[2.25rem] md:text-5xl/[3.5rem] lg:text-6xl/[4rem] xl:text-7xl/[5rem]">
            Learn from your<br className="block sm:hidden"/> favorite creators<br className="block sm:hidden"/> about <span
            className= "bg-gradient-to-t from-accent-500 to-accent-200 bg-clip-text text-transparent"
            >fantasy reports</span>
          </h1>
          <div className="flex flex-col gap-y-4 sm:flex-row sm:items-center sm:gap-x-4">
            <ul className="flex">
              {reviewImgs.map(
                ({image, id})=>(
                  <li key={id}
                  className="-mr-4 last:mr-0">
                    <img src={image} alt={`headshot image ${id}`} className="rounded-full size-10 border-4 border-white sm:size-12"/></li>
                )
              )}
            </ul>
              <p className="sm:text-2xl"><span
              className="text-accent-500 font-bold">5000+</span> satisfied clients in 2024</p>
          </div>
        </div>

        <figure className="hidden xl:mr-8 lg:block">
          <div className="w-[208px] h-[208px] bg-white rounded-[50%] border-[2px] border-primary-500 flex items-center justify-center">
            <div className="w-[176px] h-[176px] rounded-full bg-primary-500 text-white flex flex-col items-center justify-center ">
              <p className="text-[3rem] font-bold">1:1</p>
              <p className="text-xl font-bold">video calls</p>
            </div>
          </div>
        </figure>
      </div>
    </section>
  )
}

export default Hero