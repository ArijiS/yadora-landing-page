import React from 'react'

const Header = ({children}) => {
  return (
    <header
    className="m-auto px-4 pt-4 max-w-[90rem] sm:px-8 sm:pt-8 md:px-16 xl:px-24 xl:pt-8"
    >{children}</header>
  )
}

export default Header;