import React from 'react'
import { useState } from 'react';
import Toggle from '../../UI/Toggle';
import { pricingCards } from '../../../utils/constants';
import PricingCard from "./PricingCard";

const Pricing = () => {
  const [paymentPlan, setPaymentPlan] = useState("monthly");
  const handlePaymentPlanChange = () => {
    setPaymentPlan(
      (prev)=> {
        return prev === "monthly"? "annual" : "monthly"; 
      }
    )
  }

  return (
    <section className="max-w-[90rem] m-auto px-4 sm:px-8 md:px-16 xl:px-24 py-8 tracking-tight">
      <div className="flex flex-col items-center">
        <h2 className="text-[2rem]/[2.5rem] md:text-5xl xl:text-[3.5rem]/[4rem] font-bold tracking-tight mb-6">Start creating today<span className="text-accent-500">.</span></h2>
        <div className="flex gap-4 mb-10 text-lg items-center">
          <p>Monthly</p>
          <Toggle handleToggle={handlePaymentPlanChange} toggleLabel="switched between monthly and annual plans" paymentPlan={paymentPlan}/>
          <p>Annual</p>
        </div>
        <ul className="w-[90%] sm:w-[70%] md:w-[65%] lg:w-[85%] xl:w-full grid grid-cols-1 gap-x-4 gap-y-4 lg:grid-cols-2 xl:grid-cols-[32fr_36fr_32fr]">
          {pricingCards.map(
            (card)=>(
              <PricingCard key={card.program} card={card} paymentPlan= {paymentPlan}/>
            )
          )}
        </ul>
      </div>
    </section>
  )
}

export default Pricing;