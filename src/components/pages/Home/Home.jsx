import React from 'react'
import HomeBanner from './HeroBanner'
import Services from './Services'
import Experience from './Experience'
import AboutSection from './AboutSection'
import Gallery from './Gallery'
import Testimonials from './Testimonials'
import AllStars from './AllStars'

const Home = () => {
  return (
    <div>
      <HomeBanner/>
      <Services/>
      <Experience/>
      <Gallery/>
      <AboutSection/>
      <Testimonials/>
      <AllStars/>
    </div>
  )
}

export default Home