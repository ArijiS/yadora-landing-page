import React from 'react';
import { CiCircleCheck } from 'react-icons/ci';


const PricingCard = ({card, paymentPlan}) => {

  const pClass = {
    container: card.primary ? "pb-10 xl:pb-14" : "pb-10 xl:my-2",
    bulletColor: card.primary ? "text-accent-500" : "text-white",
    ctaColor: card.primary ? "bg-gradient-to-t from-accent-500 to-accent-200 hover:text-white" : "bg-white hover:bg-accent-500 hover:text-white transition-all duration-150",
    ctaWrapper: card.primary ? "bg-gradient-to-b from-accent-500 to-accent-200 p-0.5 rounded-2xl drop-shadow-[0px_4px_20px_rgba(255,184,76,0.2)] hover:drop-shadow-[0px_0px_30px_rgba(255,184,76,0.4)] transition-all duration-150" : "transition-all duration-150" ,
    }

  const paymentPlanText = card.price[paymentPlan] === "Free" ? "" : paymentPlan === "monthly" ? "per month" : "per year";

   return (
    <div className={`relative overflow-hidden overflow-x-hidden rounded-2xl tracking-tight bg-primary-500 px-8 pt-8 text-white ${pClass.container}`}>

      { card.primary && (<>
      <div className="absolute h-40 w-[45rem] bg-gradient-to-l from-white to-transparent rounded-[50%] opacity-25 blur-lg -rotate-45 -left-[45%]"></div>
      <div className="absolute h-35 w-[45rem] bg-gradient-to-l from-white to-transparent rounded-[50%] opacity-20 blur-lg -rotate-45 left-[40%] bottom-[50%]"></div></>)
        }

      <p className="px-6 py-2 border-2 border-white rounded-2xl max-w-min mb-10 text-sm opacity-70">{card.program}</p>
      <div className="flex items-end mb-2">
        <p className="text-4xl md:text-5xl xl:text-[3.5rem]/[4rem] font-bold">{card.price[paymentPlan]} <span className="text-[0.875rem] font-normal opacity-60">{paymentPlanText}</span></p>
        </div>
      <p className="font-semibold mb-10">{card.subheading}</p>
      <ul className="flex flex-col gap-y-3 xl:gap-y-4 mb-10 tracking-normal lg:tracking-tight">
        {card.bullets.map(
          (point, i)=>(
              
            <li key={i} className="flex items-center gap-x-4">
              <CiCircleCheck className={`size-6 ${pClass.bulletColor} stroke-1`}/>  
              {point}</li>
          )
        )}
      </ul>
      <div className={`${pClass.ctaWrapper} hover:scale-x-105 origin-center`}>
        <button className={`w-full py-4 ${pClass.ctaColor} rounded-2xl text-primary-500 cursor-pointer`}>{card.cta}</button>
      </div>

      {card.primary && (
      
      <div className="absolute top-0 right-0 p-0.5 bg-gradient-to-b from-accent-500 to-accent-200 rounded-bl-2xl rounded-tr-2xl z-10">
      <p className="px-4 py-2 bg-gradient-to-t from-accent-500 to-accent-200 rounded-bl-2xl rounded-tr-2xl text-primary-500 text-xs font-medium">most popular</p></div>)}

    </div>
  )}


export default PricingCard;