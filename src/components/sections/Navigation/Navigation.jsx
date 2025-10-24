import React from 'react'
import yadoraLogo from "../../../assets/logo.svg";
import {links} from "../../../utils/constants";
import Hamburger from "./Hamburger";


const Navigation = () => {
  return (
    <section className="flex justify-between">
      <nav className="flex items-center gap-x-8">
        <a href="#">
          <img src={yadoraLogo} alt="yadoraLogo" className="w-18 xl:w-23"/>
        </a>
        <ul className="flex items-center gap-x-8">
          {links.map(
            (item, i)=> (
              <li key={i}>
                <a href="#" className="hidden hover:text-accent-500 transition-color duration-100 lg:block xl:text-lg">{item}</a>
                </li>
            )
          )}
        </ul>
      </nav>

      <nav className="hidden items-center gap-x-8 lg:flex">
        <a href="#" className=" hover:text-accent-500 transition-color duration-100 xl:text-lg">
          Sign in</a>
        <button className=
        "bg-primary-500 text-white px-8 py-4 rounded-[16px] cursor-pointer hover:bg-accent-500 hover:scale-x-105 origin-center transition-all duration-150 xl:text-lg">
          Get Started</button>
      </nav>
      <Hamburger />
    </section>
  )
}

export default Navigation