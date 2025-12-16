import React from 'react'
import Rightcard from './rightcard'

const center = ({users}) => {
  return (
    
    <div className='flex px-12 py-4'>
      <div className='left h-[90vh] w-1/3 flex flex-col justify-between py-8 '>
        <div className='p-4 flex flex-col gap-6 '>
            <h1 className='text-6xl text-shadow-black font-bold leading-[1.1]'>Prospective Customer Segmentation</h1>
            <p className='text-lg'>Depending on customer  satisfaction and access to banking products, potential target audiance can be divided into three groups</p>
        </div>

        <div>
            <img src="https://img.icons8.com/?size=100&id=39971&format=png" alt="" />
        </div>
      </div>
      <div id='right' className='right h-[85vh] w-2/3 p-4 flex flex-nowrap gap-10 overflow-x-auto'>
        {users.map((u) => (
          <Rightcard id={u.id} img={u.img} intro={u.intro} />
        ))}
      </div>
    </div>
  )
}

export default center
