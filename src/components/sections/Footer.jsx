import React from 'react'
import { footerCols } from '../../utils/constants';
import { footerSocials } from '../../utils/constants';
import yadoraLogo from "../../assets/logo.svg"

const Footer = () => {
  return (
    <footer className="max-w-[90rem] mx-auto pt-16 pb-8 sm:pb-16 xl:pb-28 px-4 sm:px-8 md:px-16 xl:px-24">
      <div className="flex flex-col-reverse gap-16 lg:flex-row lg:justify-between">

        <div className="flex flex-col gap-y-8 justify-between">
          <a href="#"><img src={yadoraLogo} alt="yadora-logo" /></a>
          
            <div className="flex gap-x-2">
              {footerSocials.map(
            (social)=> (
              <a href='#' key={social.id}>
              <img src={social.logo} alt={social.name} />
              </a>
            )
          )}
            </div>
          
        </div>
        
        <div className="grid grid-cols-2 gap-y-6 gap-x-4 md:grid-cols-4 md:gap-x-8">
          {footerCols.map(
          ({id, heading, links})=>(
            <div key={id} className="w-fit md:min-w-[11.25rem]">
              <p className="text-lg/[1.625rem] font-bold mb-4">{heading}</p>
              <ul className="flex flex-col gap-y-2">
                {links.map(
                  (item, i)=>(
                    <li key={`${item}-${i}`}><a href="#" className="hover:text-accent-500 transition-all duration-150">{item}</a></li>
                  )
                )}
              </ul>
            </div>
          )
        )}
        </div>
        

      </div>
    </footer>
  )
}

export default Footer