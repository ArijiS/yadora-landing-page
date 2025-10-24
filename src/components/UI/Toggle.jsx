import React from 'react'

const Toggle = ({handleToggle, toggleLabel, paymentPlan}) => {

  const toggleColor = paymentPlan === "monthly" ? "before:bg-white" : "before:bg-accent-500";

  return (
    <label className="relative block w-20 h-10 bg-primary-500 rounded-xl cursor-pointer">
        <input type="checkbox" className="peer absolute w-0 h-0 opacity-0" onChange={handleToggle} aria-label={toggleLabel}/>
        <span className={`before:absolute before:w-8 before:h-8 ${toggleColor} before:top-1 before:left-1 before:transition-all before:duration-300 peer-checked:before:translate-x-10 before:rounded-lg`}></span>
    </label>
  )
}

export default Toggle;