import React from 'react'
import { ImQuotesLeft } from 'react-icons/im';

const Testimonial = ({testimonial}) => {
  return (
    <figure className="inline-block bg-white-shade p-6 lg:p-8 rounded-2xl mx-2 lg:mx-4 w-96 tracking-tight text-primary-500 text-wrap">
      <blockquote>
        <div className="flex justify-between items-start mb-2">
          <ImQuotesLeft className="size-12 lg:size-14 stroke-primary-500"/>
          <p className="text-sm py-1 px-3 bg-gradient-to-t from-accent-500 to to-accent-200 rounded-md">{testimonial.program}</p>
        </div>

        <p className="mb-6 lg:mb-8 font-medium">{testimonial.description}</p>

        <div className="flex gap-x-4 items-center">
          <img src={testimonial.image} alt={`${testimonial.name}-image`} className="size-14 lg:size-16 rounded-full"/>
          <div>
            <cite className="font-semibold not-italic">{testimonial.name}</cite>
            <p className="text-sm font-normal text-primary-50">{testimonial.title}</p>
          </div>
        </div>
      </blockquote>
    </figure>
  )
}

export default Testimonial