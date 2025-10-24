import React from 'react'
import dashboardImage from "../../assets/dashboard.webp";
const Dashboard = () => {
  return (
    <section className="relative">
      <div className="absolute bg-primary-500 w-full h-[51%] -z-10 -bottom-[2px]"></div>
      <div className=
      "m-auto grid justify-center max-w-[90rem] py-8 px-4 sm:px-8 md:px-16 md:py-16 xl:px-24">
        <img src={dashboardImage} alt="" className="block w-full"/>
      </div>
    </section>
  )
}

export default Dashboard