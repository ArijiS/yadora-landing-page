import React from 'react'
import { RxCaretRight } from 'react-icons/rx';
import { appStatsImgs, appStats } from '../../utils/constants';

const AppStatistics = () => {
  return (
    <section className="bg-primary-500 text-white">
      <div className="flex flex-col px-4 max-w-[90rem] m-auto pt-10 pb-16 md:pt-16 md:pb-32 gap-y-12 xl:gap-y-28 sm:gap-y-16 md:gap-y-24 md:px-16 sm:px-8 xl:px-24">
        <div>
          <h2 className="font-medium tracking-tight sm:font-bold
           text-3xl sm:text-4xl md:text-5xl/[3.5rem] lg:text-6xl/[4.6rem] xl:text-7xl/[5.6rem]
          "><span className="bg-gradient-to-t from-accent-500 to-accent-200 text-transparent bg-clip-text">Get direct</span><br/>
          knowledge and insights.
          </h2>
        </div>

        <ul className="grid gap-y-4 grid-cols-1 sm:grid-cols-3 sm:gap-x-4 lg:gap-x-6 xl:gap-x-8 ">
          {appStatsImgs.map(
            ({id, name, image, description})=>(
              <li key={id} className="group relative mx-auto">
                <p className="absolute invisible top-0 bottom-0 left-0 right-0 rounded-xl
                px-4 py-8 bg-primary-800/40 tracking-tight opacity-0 transition-all group-hover:visible group-hover:opacity-100 text-[1rem] lg:text-xl">{description}</p>
                <img src={image} alt={name} className="rounded-xl w-full h-auto"/>
                <p className="visible absolute bg-white/20 py-0.5 px-1 rounded-lg backdrop-blur-sm opacity-100 transition-all group-hover:opacity-0 group-hover:invisible text-sm sm:px-2 sm:py-1 sm:text-[1rem] bottom-6 left-5 lg:bottom-8 lg:left-6">{name}</p>
              </li>
            )
          )}
        </ul>

        <div className="flex sm:items-end sm:flex-row flex-col gap-y-16 items-center justify-between">
          <ul className="flex flex-col items-center gap-8 sm:mb-0 sm:flex-row md:gap-14 lg:gap-20 xl:gap-24">
            {appStats.map(
              ({id, value, description})=>(
                <li key={id} className="text-center sm:text-left">
                  <p className="text-accent-500 font-bold text-[2.5rem]/[3rem] md:text-5xl lg:text-6xl xl:text-7xl">{value}</p>
                  <p className="text-white mt-2 font-normal sm:text-2xl lg:text-[2rem]/[2.5rem]">{description}</p>
                </li>
              )
            )}
          </ul>

          <div className="flex gap-6 items-center">
            <p className="font-semibold sm:font-normal sm:text-2xl lg:text-[2rem]/[2.5rem]">Explore the <br className="hidden sm:block"/>marketplace</p>
            <button className="group flex justify-center items-center bg-gradient-to-t from-accent-500 to-accent-200 rounded-full transition-all duration-200 cursor-pointer
             size-[2.25rem] sm:size-10 md:size-12 lg:size-14 xl:size-16 ">
              <RxCaretRight className="size-12 text-primary-500 group-hover:text-white transition-colors"/>
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}

export default AppStatistics