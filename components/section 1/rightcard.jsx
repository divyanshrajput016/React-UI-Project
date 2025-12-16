import React from 'react'

const rightcard = (props) => {
  return (
    <div className='h-full bg-pink-300 rounded-4xl w-80 overflow-hidden relative shrink-0'>
      <img className='h-full w-full object-cover object-center' src={props.img} alt="" />
      <div className='absolute top-0 left-0 p-4 h-full w-full '>
        <h2 className=' bg-white w-10 h-10 rounded-full pl-4 pt-2'>{props.id}</h2>
      </div>
      <div className='absolute bottom-0 left-0 p-4 text-white font-bold'>
        <p className='text-sm'>{props.intro}</p>
        <div className='flex justify-between mt-4'>
          <button className='bg-blue-500 rounded-full h-12 px-8 '>Subscribed</button>
          <img className='bg-blue-500 rounded-full h-12 w-12 p-1 text-white' src="https://img.icons8.com/?size=100&id=39777&format=png" alt="" />
        </div>
      </div>
    </div>  
  )
}

export default rightcard
