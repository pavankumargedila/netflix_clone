import React from 'react'
import './Home.css'
import Navbar from '../../Components/Navbar/Navbar'
import herobg from '../../../public/background_banner.jpg'
import herocard from '../../../public/hero_title.png'
import playicon from  '../../../public/play_icon.png'
import playinfo from  '../../../public/info_icon.png'
import TitleCards from '../../Components/TitleCards/TitleCards'

const Home = () => {
  return (
    <div className='home'>
      <Navbar/>
      <div className='hero'>
        <img src={herobg} alt='heroimg' className='herobanner'/>
        <div className='herotittle'>
          <img src={herocard} alt='herocard' className='herocard'/>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</p>
          <div className='herobtns'>
            <button className='btn'><img src={playicon}/>Play</button>
            <button className='btn btn-dark'><img src={playinfo}/>More Info</button>
          </div>
          <TitleCards/>
        </div>

      </div>

      
    </div>
  )
}

export default Home
