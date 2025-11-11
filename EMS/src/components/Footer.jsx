import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    
    
<footer className='bg-gray-900  flex gap-10'>
        <div>
          <Link><img src=""></img> </Link>
          <p className='py-10 px-10  text-gray-400 text-l'>Established in 2014, we set out to revolutionize hosting in India <br /> by delivering lightning-fast RDP, VPS, dedicated servers, <br /> and web hosting. Designed for unbeatable speed, top-notch security, <br /> and round-the-clock support, we’re here to power your online success!</p>
        </div>
   <div className='flex gap-20 py-5 px-5'>
      <div className='flex flex-col gap-5'>
        <h3 className='font-medium text-3xl text-gray-50'>VPS</h3>
        <ul className='flex flex-col gap-3 text-gray-400 text-xl'>
          <Link><li className='hover:text-blue-500'>Australia VPS</li></Link>
          <Link><li className='hover:text-blue-500'>Canada VPS</li></Link>
          <Link><li className='hover:text-blue-500'>Finland VPS</li></Link>
          <Link><li className='hover:text-blue-500'>Germany VPS</li></Link>
         <Link><li className='hover:text-blue-500'>Honk Kong VPS</li></Link> 
         <Link><li className='hover:text-blue-500'>Indian VPS</li></Link> 
          <Link><li className='hover:text-blue-500'>Los Angeles VPS</li></Link>
          <Link><li className='hover:text-blue-500'>Netherlands VPS</li></Link>
          <Link><li className='hover:text-blue-500'>New York VPS</li></Link>
          <Link><li className='hover:text-blue-500'>Russia VPS</li></Link>
          <Link><li className='hover:text-blue-500'>Singapore VPS</li></Link>
          <Link><li className='hover:text-blue-500'>USA VPS</li></Link>
          <Link><li className='hover:text-blue-500'>UK VPS</li></Link>
        </ul>
      </div>
      <div className='flex flex-col gap-8'>
        <h3 className='font-medium text-3xl  text-gray-50'>RDP</h3>
        <ul className='flex flex-col gap-3  text-gray-400 text-xl'>
          <Link></Link><li className='hover:text-blue-500'>Cheap RDP</li>
          <Link></Link><li className='hover:text-blue-500'>Admin RDP</li>
          <Link></Link><li className='hover:text-blue-500'>Extreme Encoding  RDP</li>
          <Link></Link><li className='hover:text-blue-500'>Encoding RDP</li>
          <Link></Link><li className='hover:text-blue-500'>GPU RDP</li>
          <Link></Link><li className='hover:text-blue-500'>Rendering RDP</li>
         <Link></Link> <li className='hover:text-blue-500'>10 GBPS RDP</li>
       </ul>
        <div>
          <h3 className='font-medium text-3xl  text-gray-50'>Other VPS</h3>
        <ul className='flex flex-col gap-3  text-gray-400 text-xl'>
         <Link></Link><li className='hover:text-blue-500'>Botting VPS</li>
          <Link></Link><li className='hover:text-blue-500'>Forex VPS</li>
          <Link></Link><li className='hover:text-blue-500'>Linux VPS</li>
          <Link></Link><li className='hover:text-blue-500'>Windows VPS</li>
          <Link></Link><li className='hover:text-blue-500'>Residential VPS</li>
          <Link></Link><li className='hover:text-blue-500'>Residential IP VPS</li>
        </ul>
      </div> 
       </div>
       <div className='flex flex-col gap-5'>
        <h3 className='font-medium text-3xl  text-gray-50'>Dedicated Server</h3>
        <ul className='flex flex-col gap-3  text-gray-400 text-xl'>
         <Link> <li className='hover:text-blue-500'>Dedicated Server</li></Link>
         <Link></Link> <li className='hover:text-blue-500'>Cheap Dedicated Server</li>
          <Link></Link><li className='hover:text-blue-500'>Cheap USA Dedicated Server</li>
          <Link></Link><li className='hover:text-blue-500'>AMD Dedicated Server</li>
          <Link></Link><li className='hover:text-blue-500'>USA Dedicated Server</li>
          <Link></Link><li className='hover:text-blue-500'>Europe Dedicated Server</li>
          <Link></Link><li className='hover:text-blue-500'>Beast Dedicated Server</li>
          <Link></Link><li v>Germany Dedicated Server</li>
          <Link></Link><li className='hover:text-blue-500'>10 GBPS Dedicated Server</li>
        </ul>
        </div>
       
      </div>
 </footer>
  
 )
}
  export default Footer
