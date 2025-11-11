import { useState } from 'react'
import { Link } from 'react-router-dom'
import {Route,Routes } from 'react-router-dom'
import Home from './components/Home'
import Navbar from './components/Navbar'
import VPSPage from './pages/vps/Page'
import cloudy from './assets/cloudy.png'
import ResidentialPage from './pages/residentialrdp/Page'
import StreamingPage from './pages/streamingrdp/Page'
import RdpPage from './pages/rdp/Page'
import PrivatePage from './pages/privaterdp/Page'
import DedicatedServerPage from './pages/dedicatedserver/Page'
import ClientAreaPage from './pages/clientarea/Page'
import BlogPage from './pages/blog/Page'
import moon1 from './assets/moon1.jpg'
import moon2 from './assets/moon2.jpg'
import moon3 from './assets/moon3.jpg'
import Footer from './components/Footer'
import RDP99 from './components/RDP99'



function App() {
  

  return (
    <>

    <Navbar></Navbar>
   


    <Routes>
       {/* <Route path="/" element={<RDP99></RDP99>}/> */}
         <Route path="/home" element={<Home></Home>}/>
           <Route path="/vps" element={<VPSPage></VPSPage>}/>
           <Route path="/rdp" element={<RdpPage></RdpPage>}/>
             <Route path="/residential-rdp" element={<ResidentialPage></ResidentialPage>}/>
               <Route path="/private-rdp" element={<PrivatePage></PrivatePage>}/>
                 <Route path="/streaming-rdp" element={<StreamingPage></StreamingPage>}/>
                   <Route path="/dedicated-server" element={<DedicatedServerPage></DedicatedServerPage>}/>
                     <Route path="/blog" element={<BlogPage></BlogPage>}/>
                       <Route path="/client-area" element={<ClientAreaPage></ClientAreaPage>}/>
     </Routes>
        <Home></Home>
      <Footer></Footer>


    

    
     
    
    
    
    
     
    
    
    </>
  )
}

export default App
