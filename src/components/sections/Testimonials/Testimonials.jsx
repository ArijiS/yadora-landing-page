import React from 'react'
import Testimonial from './Testimonial';
import {testimonials} from "../../../utils/constants";


const Testimonials = () => {
  return (
    <section className="max-w-[90rem] m-auto py-12 lg:py-16 xl:py-24">
      <h2 className="px-4 sm:px-8 lg:px-16 xl:px-24 mb-16 text-[2rem]/[2.5rem] sm:text-4xl md:text-5xl xl:text-[3.5rem]/[4rem] font-bold">Listen to what our <span className="underline decoration-accent-500 decoration-8 underline-offset-2">satisfied</span><br className="hidden sm:block"/> clients have to say</h2>
      <div className="relative">

        <div className="absolute top-0 -left-0.5 h-full w-24 sm:w-32 md:w-48 lg:w-64 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute top-0 -right-0.5 h-full w-24 sm:w-32 md:w-48 lg:w-64 bg-gradient-to-l from-white to-transparent z-10"></div>
        <div className="mb-4 lg:mb-6 whitespace-nowrap overflow-hidden">
          <div className="inline-block animate-marquee">
            {testimonials.slice(0, 4).map(
              (testimonial)=>(
                <Testimonial key={testimonial.name} testimonial={testimonial}/>
              )
            )}
          </div>
          <div className="inline-block animate-marquee">
            {testimonials.slice(0, 4).map(
              (testimonial)=>(
                <Testimonial key={testimonial.name} testimonial={testimonial}/>
              )
            )}
          </div>
        </div>

        <div className="mb-6 whitespace-nowrap overflow-hidden">
          <div className="inline-block animate-marquee-slowed">
            {testimonials.slice(4, 8).map(
              (testimonial)=>(
                <Testimonial key={testimonial.name} testimonial={testimonial}/>
              )
            )}
          </div>
          <div className="inline-block animate-marquee-slowed">
            {testimonials.slice(4, 8).map(
              (testimonial)=>(
                <Testimonial key={testimonial.name} testimonial={testimonial}/>
              )
            )}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Testimonials;