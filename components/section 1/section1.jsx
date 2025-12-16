import React from 'react'
import Navbar from './navbar'
import Center from './center'

const section1 = ({users}) => {

  return (
    <div className='h-screen'>
      <Navbar/>
      <Center users={users}/>
    </div>
  )
}

export default section1
