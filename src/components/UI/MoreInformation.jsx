import React from 'react'
import tweleveDots from "../../assets/tweleve-dots.svg";

const MoreInformation = () => {
  return (
    <>
        <div className="relative bg-primary-500 text-white p-12 md:p-14 xl:p-20 rounded-tl-2xl rounded-tr-2xl">
            <img src={tweleveDots} alt="decorative-items" className="absolute top-20 left-0 z-10 h-auto"/>
            <img src={tweleveDots} alt="decorative-items" className="absolute top-20 right-0 z-10 h-auto"/>
            <h2 className="text-[2rem]/[2.5rem] sm:text-4xl/[4rem] md:text-5xl/[4.5rem] lg:text-6xl/[5rem] xl:text-7xl/[5.6rem] font-bold tracking-tight mb-6">
            <span className="bg-gradient-to-t from-accent-500 to-accent-200 text-transparent bg-clip-text">Supercharge</span> your business</h2>
            <p className="text-md/[1.5rem] sm:text-lg/[2rem] lg:text-2xl/loose tracking-tight font-light">Interested in learning more about how Yadora can grow your small business?</p>
        </div>

        <div className="sm:relative mx-6 my-10 lg:mx-20 lg:my-12 text-white flex flex-col gap-y-2.5">
            <input type="email" name="email" placeholder="janedoe@geemale.com"
            className="bg-white-shade relative h-[4.5rem] placeholder:text-primary-50 px-8 rounded-2xl w-full text-lg text-primary-500"/>
            <button className="w-full h-16 sm:w-fit sm:absolute sm:h-14 sm:top-2 sm:right-2 sm:z-10 cursor-pointer text-lg tracking-tight px-6 bg-primary-500 rounded-2xl hover:px-8 transition-all duration-200 hover:text-primary-500 hover:bg-accent-500">Learn more</button>
        </div>
    </>
  )
}

export default MoreInformation;