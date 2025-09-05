// eslint-disable-next-line no-unused-vars
import React from 'react'

const NewsletterBox = () => {
    const onSubmitHandler=(event)=>{
       event.preventDefault();
    }
  return (
    <div className='text-center'>
        <p className='text-2xl font-medium text-gray-800'>Subscribe now & get 20% off</p>
        <p className='mt-3 text-gray-400'>
        When you subscribe to our newsletter, you'll instantly receive 20% off your first purchase!
        </p>
        <form onSubmit={onSubmitHandler} className='flex items-center w-full gap-3 pl-3 mx-auto my-6 border sm:w-1/2 ' >
            <input className='w-full outline-none sm:flex-1' type="email" placeholder="abdisamad@gmail.com" required/>
            <button type='submit' className='px-10 py-4 text-xs text-white bg-black'>SUBSCRIBE</button>
        </form>

    </div>
  )
}

export default NewsletterBox