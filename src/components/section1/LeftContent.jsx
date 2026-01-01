import React from 'react'
import HeroText from './HeroText'
import Arrow from './Arrow'
import Rightcard from './Rightcard'

const LeftContent = () => {
  return (
    <div className='h-full flex flex-col justify-between w-2/5 '>
      <HeroText/>  
      <Arrow/>
        
    </div>
  )
}

export default LeftContent
