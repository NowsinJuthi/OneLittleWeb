import React from 'react'
import Menupage from './Menu/page'
import Sliderpage from './Slider/page'
import Industriespage from './Industries/page'
import Servicepage from './Service/page'

const page = () => {
  return (
    <div>
      <Menupage/>
      <Sliderpage/>
      <Industriespage/>
      <Servicepage/>
    </div>
  )
}

export default page