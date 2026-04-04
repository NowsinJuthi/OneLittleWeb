import React from 'react'
import Menupage from './Menu/page'
import Sliderpage from './Slider/page'
import Industriespage from './Industries/page'
import Servicepage from './Service/page'
import Pricingpage from './Pricing/page'
import Packagespage from './Packages/page'
import Logopage from './Logo/page'
import GettingStartedpage from './GettingStarted/page'
import Choosepage from './Choose/page'
import Reviewpage from './Review/page'
import Questionpage from './Question/page'
import Footerpage from './Footer/page'

         
const page = () => {
  return (
    <div>
      <Menupage/>
      <Sliderpage/>
      <Industriespage/>
      <Servicepage/>
      <Pricingpage/>
      <Packagespage/>
      <Logopage/>
      <GettingStartedpage/>
      <Choosepage/>
      <Reviewpage/>
      <Questionpage/>
      <Footerpage/>
    </div>
  )
}

export default page