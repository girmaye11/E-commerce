import React from 'react'
import Hero from '../Components/Hero'
import Hero2 from '../Components/Hero2'
import Latestcoll from '../Components/Latestcoll'
import BestSeller from '../Components/BestSeller'
import Ourpolicy from '../Components/Ourpolicy'
import Newsletterbox from '../Components/Newsletterbox'

const Home = () => {
  return (
     <div>
       <Hero/>
       <Latestcoll/>
       <BestSeller/>
       <Ourpolicy/>
       <Newsletterbox/>
     </div>
  )
}

export default Home
