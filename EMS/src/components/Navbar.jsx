import { Link } from "react-router-dom";
import cloudy from "../assets/cloudy.png"
import { Check, Logs } from "lucide-react";
import heroImg from "../assets/dprHero.png"



const Navbar = () => {
  return (

    <header className="  lg:block hidden min-h-[80vh] pb-10 " style={{ backgroundImage: `url(${cloudy})` }}>
      <nav className="h-20 flex items-center pt-16 text-white bg-cover bg-center md:justify-center justify-betweencursor-pointer md:px-0 px-4 gap-8  lg:text-md py-1'"
      >

        <ul className='flex items-center md:justify-center justify-between cursor-pointer md:px-0 px-4 gap-8 text-md text-gray-800 font-semibold  py-1 '>
          <Link to={"/"} className='px-2 py-0.5  '><li className="text-4xl"><span className="text-blue-700">RDP</span>99</li></Link>
          <Link to={"/home"} className='px-2 py-0.5  cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>Home</li></Link>
          <Link to={"/vps"} className='px-2 py-0.5  cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200' ><li>VPS</li></Link>
          <Link to={"/rdp"} className='px-2 py-0.5  cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>RDP</li></Link>
          <Link to={"/residential-rdp"} className='px-2 py-0.5  cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>Redential RDP</li></Link>
          <Link to={"/private-rdp"} className='px-2 py-0.5  cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>Private RDP</li></Link>
          <Link to={"/streaming-rdp"} className='px-2 py-0.5  cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>Streaming RDP</li></Link>
          <Link to={"/dedicated-servers"} className='px-2 py-0.5  cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>Dedicated Servers</li></Link>
          <Link to={"/blog"} className='px-2 py-0.5  cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>Blog</li></Link>
          <Link to={"/client-area"} className='px-2 py-0.5  cursor-pointer hover:bg-gray-500 hover:text-[gray]] duration-200'><li>ClientArea</li></Link>
          <Logs />
        </ul>

      </nav>

      <div className="px-25 flex flex-row justify-between">
        <p className=" mt-40  text-5xl font-bold leading-14 text-[#8B8B8B]  ">Budget Friendly <span className="text-black">RDP,<br />VPS and Dedicated <br></br> Servers </span> For Every Need

          <div className=" pt-5 flex flex-col gap-10 items-center">


            <ul className=" text-gray-500 text-xl flex flex-col gap-4 pt-8 ">
              <li className="flex"> <Check /> Wide range of RDP, VPS, and Dedicated Servers</li>
              <li className="flex">  <Check /> Unmatched Performance and Rock-Solid Reliability</li>
              <li className="flex">  <Check /> Expert technical support available 24x7x365</li>
            </ul>
            <div className=" flex gap-5 text-sm  w-full  md:flex-row flex-col ">
              <button className=" border border-[#3396D3] rounded-lg hover:bg-blue-900 py-3 px-3 bg-[#3396D3] text-white font-semibold shadow-2xl    ">View Plans</button>
              <button className="border border-[#3396D3] rounded-lg  hover:bg-[#3396D3] hover:text-white font-semibold py-3 px-3 bg-white-600 text-black">Talk to an Expert</button>
            </div>
          </div>

        </p>
        <img className="h-150" src={heroImg} alt="" />
      </div>

    </header >




  )
}

export default Navbar
