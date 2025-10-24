import React from 'react'
import hamburgerLogo from "../../../assets/hamburger.svg"

const Hamburger = () => {
  return (
    <button className="lg:hidden">
      <img src={hamburgerLogo} alt="hamburger-logo" className="size-6 trainsition-all duration-200 hover:-rotate-90"/>
      </button>
  )
}

export default Hamburger;