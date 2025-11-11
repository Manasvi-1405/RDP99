import { Link } from "react-router-dom";
import cloudy from "../assets/cloudy.png"
import {  Logs } from "lucide-react";



const Navbar = () => {
  return (
    
    <div className=" lg:block hidden ">
         <nav   className="h-20 flex items-center text-white bg-cover bg-center md:justify-center justify-betweencursor-pointer md:px-0 px-4 gap-8 text-sm lg:text-md py-1'"
      style={{ backgroundImage: `url(${cloudy})` }}>
       
        <ul className='flex items-center md:justify-center justify-between cursor-pointer md:px-0 px-4 gap-8 text-sm lg:text-md py-1 '>
           <Link to={"/"} className='px-2 py-0.5  '><li className="text-4xl"><span className="text-blue-400">RDP</span>99</li></Link>
           <Link to={"/home"} className='px-2 py-0.5 text-xl cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>Home</li></Link>
           <Link to={"/vps"} className='px-2 py-0.5 text-xl cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200' ><li>VPS</li></Link> 
           <Link to={"/rdp"} className='px-2 py-0.5 text-xl cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>RDP</li></Link>
           <Link to={"/residential-rdp"} className='px-2 py-0.5 text-xl cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>Redential RDP</li></Link>
           <Link to={"/private-rdp"} className='px-2 py-0.5 text-xl cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>Private RDP</li></Link>
           <Link to={"/streaming-rdp"} className='px-2 py-0.5 text-xl cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>Streaming RDP</li></Link>
           <Link  to={"/dedicated-servers"} className='px-2 py-0.5 text-xl cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>Dedicated Servers</li></Link>
           <Link  to={"/blog"}className='px-2 py-0.5 text-xl cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>Blog</li></Link>
           <Link  to={"/client-area"} className='px-2 py-0.5 text-xl cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>ClientArea</li></Link>
            <Logs />
        </ul>

      </nav>
    
</div >


      
    
  )
}

export default Navbar
