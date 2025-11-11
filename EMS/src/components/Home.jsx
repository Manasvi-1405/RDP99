import moon1 from '../assets/moon1.jpg'
import moon2 from '../assets/moon2.jpg'
import moon3 from '../assets/moon3.jpg'
import cloudy from '../assets/cloudy.png'
import { Link } from "react-router-dom"
import { Check, } from "lucide-react";
import Rectangle from "../assets/Rectangle.png"
import img1 from '../assets/img1.png'
import img2 from '../assets/img2.png'
import stars from '../assets/stars.png'
import img4 from '../assets/img4.png'


function Home() {
  return (
    <div className="flex flex-col  gap-20">

      <div>
        {/* <img className="" src={cloudy} alt="" /> */}



        {/* <div>animation</div> */}

        <div className="relative overflow-hidden  py-4 flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">


          <div className="flex whitespace-nowrap animate-marquee float-box">
            <p className="mx-8 text-lg font-semibold text-[#3396D3] border border-[#3396D3] bg-white py-3 px-4 rounded-xl">
              Lifetime Recurring Discount10% OffUse Code ILOVE99RDP10
            </p>
            <p className="mx-8 text-lg font-semibold text-[#3396D3] border border-[#3396D3] bg-white py-3 px-4 rounded-xl">
              Pay with Credit Card via Stripe Gateway Stars_img
            </p>
            <p className="mx-8 text-lg font-semibold text-[#3396D3] border border-[#3396D3] bg-white py-3 px-4 rounded-xl">
              Pay with Credit Card via Stripe Gateway Stars_img
            </p>
          </div>  

        </div>



        <div className="flex flex-col gap-5 ">
          <div className="text-5xl text-gray-900 font-bold flex items-center justify-center m:flex flex-col gap-2"> Checkout Our Best Server Plans</div>
          <div className="pt-5 flex items-center text-xl text-center justify-center text-gray-600 ">Our dedicated RDP plans are engineered for the pure growth of your resource-heavy project. No limits. Choose a plan from <br /> the options and get started.</div>
          <div className="pt-5 flex items-center text-2xl font-semibold   justify-center" >Use coupon code <button className=" border border-rounded-sm border-blue-200 bg-blue-200 text-blue-500 font-medium">RDPFAMILY</button> to get <button className=" border border-rounded-sm border-blue-200 bg-blue-200 text-gray-600 font-medium">10%</button> Off on first Order. </div>
          <div className="flex justify-evenly mt-10">
            <button className="bg-white border  border-[#3396D3] rounded-xl shadow-2xl  text-[#3396D3] font-medium text-xl py-5 px-5 ">CheapRdp</button>
            <button className="bg-white border border-[#3396D3] rounded-xl shadow-2xl  text-[#3396D3] font-medium text-xl py-5 px-5 ">Admin VPS</button>
            <button className="bg-[#3396D3] border border-[#3396D3] rounded-xl shadow-2xl  text-white font-medium text-xl py-5 px-5 ">Dedicated Server</button>
            <button className="bg-white border border-[#3396D3] rounded-xl shadow-2xl  text-[#3396D3] font-medium text-xl py-5 px-5 ">Change to USD</button>
          </div>
        </div>
      </div>


      {/* card */}

      <div className=" grid grid-cols-3 gap-8 px-26">

        {/* div1 */}
        <div className="border  border-gray-300 flex flex-col gap-10  p-6 font-medium shadow-2xl rounded-xl ">
          <h3 className="text-2xl font-medium">Admin RDP</h3>

          <h4 className="text-[#3396D3] text-5xl   font-bold"><span className="text-gray-300 line-through text-xl">$10</span>$5</h4>
          <p>Buy cheap RDP</p>
          <button className="bg-[#3396D3] text-white font-2xl  py-3 px-3 w-full  rounded-xl  "> Order Now</button>
          <p className="font-bold text-xl">What’s Included?</p>
          <div className="text-gray-700 ">
            <ul className="flex flex-col gap-3">
              <li>1 vCPU</li>
              <li>1 GB DDR4 RAM</li>
              <li>1000 Mbps Unmetered Bandwidth</li>
              <li>25 GB Storage</li>
              <li>1 Dedicated IP</li>
              <li>No Setup Fee</li>
            </ul>
          </div>
        </div>

        {/* div2 */}
        <div className="border  border-gray-300 flex flex-col gap-10 font-medium p-6 shadow-2xl rounded-xl">
          <h3 className="text-2xl">Streaming RDP#1</h3>
          <h4 className="text-[#3396D3] text-5xl"><span className="text-gray-300 line-through text-xl">$32</span>$16</h4>
          <p>Smooth Streaming</p>
          <button className="bg-[#3396D3] text-white font-2xl py-3 px-3 w-full  rounded-xl "> Order Now</button>
          <p className="font-bold text-xl">What’s Included?</p>
          <div className="text-gray-700">
            <ul className="flex flex-col gap-3">
              <li>AMD Ryzen 5 3600</li>
              <li>6 Core 12 Threads</li>
              <li>64 GB DDR4 RAM</li>
              <li>1 Gbps Internet Speed</li>
              <li>1 Gbps Internet Speed</li>
              <li>No Admin Access</li>
            </ul>
          </div>
        </div>


        {/* div3*/}
        <div className="border  border-gray-300 flex flex-col gap-10 font-medium p-6 shadow-2xl rounded-xl">
          <div className=" "> <h3 className="text-2xl">GPU RDP#1</h3></div>

          <h4 className="text-[#3396D3] text-5xl "><span className="text-gray-300 line-through text-xl">$30</span>$30</h4>
          <p>Inbuilt Graphics Card</p>
          <button className="bg-[#3396D3] text-white font-2xl py-3 px-3 w-full rounded-xl "> Order Now</button>
          <p className="font-bold text-xl">What’s Included?</p>
          <div className="text-gray-700 ">
            <ul className="flex flex-col gap-3">
              <li>Intel® Core™ i7-6700</li>
              <li>Quad-Core 8T 4GHz</li>
              <li>64 GB DDR4 RAM</li>
              <li>1 Gbps Internet Speed</li>
              <li>50 GB Pure SSD Disk</li>
              <li>No Admin Access</li>
            </ul>
          </div>
        </div>
      </div>

      {/* blue page */}
      <div className="bg-[#3396D3] overflow-hidden">

        <div className="flex justify-center overflow-hidden">
          <h2 className="text-white text-4xl font-bold">What Sets Our Servers Apart?</h2>

          <h6 className="text-white  font-bold">Here are Few reasons make 99RDP stand out from the rest!</h6>
        </div>

        <div className="grid grid-cols-3 gap-10 max-w-8xl w-auto py-10 px-10 m-10 ">

          <div className="border-1 border-[#3396D3] rounded-xl flex flex-col gap-5 bg-white shadow-2xl  ">
            <h3 className="text-3xl font-bold py-5 px-5  ">Affordable Pricing</h3>
            <p className="text-gray-700 text-xl py-5 px-5 ">Our Windows RDP services offer <br /> competitive and budget-friendly pricing options, <br /> making them accessible to a wider range of users.</p>
          </div>

          <div className="border-1 border-[#3396D3] rounded-xl  flex flex-col gap-5 bg-white shadow-2xl ">
            <h3 className="text-3xl font-bold py-5 px-5 ">Affordable Pricing</h3>
            <p className="text-gray-700 text-xl py-5 px-5 ">Our Windows RDP services offer <br /> competitive and budget-friendly pricing options, <br /> making them accessible to a wider range of users.</p>
          </div>

          <div className="border-1 border-[#3396D3] rounded-xl  flex flex-col gap-5 bg-white shadow-2xl ">
            <h3 className="text-3xl font-bold py-5 px-5 ">Affordable Pricing</h3>
            <p className="text-gray-700 text-xl py-5 px-5 ">Our Windows RDP services offer <br /> competitive and budget-friendly pricing options, <br /> making them accessible to a wider range of users.</p>
          </div>

          <div className="border-1 border-[#3396D3] rounded-xl  flex flex-col gap-5 bg-white shadow-2xl ">
            <h3 className="text-3xl font-bold py-5 px-5 ">Affordable Pricing</h3>
            <p className="text-gray-700 text-xl py-5 px-5 ">Our Windows RDP services offer <br /> competitive and budget-friendly pricing options, <br /> making them accessible to a wider range of users.</p>
          </div>

          <div className="border-1 border-[#3396D3] rounded-xl  flex flex-col gap-5 bg-white shadow-2xl ">
            <h3 className="text-3xl font-bold py-5 px-5 ">Affordable Pricing</h3>
            <p className="text-gray-700 text-xl py-5 px-5 ">Our Windows RDP services offer <br /> competitive and budget-friendly pricing options, <br /> making them accessible to a wider range of users.</p>
          </div>

          <div className="border-1 border-[#3396D3] rounded-xl  flex flex-col gap-5 bg-white shadow-2xl ">
            <h3 className="text-3xl font-bold py-5 px-5 ">Affordable Pricing</h3>
            <p className="text-gray-700 text-xl py-5 px-5 ">Our Windows RDP services offer <br /> competitive and budget-friendly pricing options, <br /> making them accessible to a wider range of users.</p>
          </div>

          <div className="border-1 border-[#3396D3] rounded-xl  flex flex-col gap-5 bg-white shadow-2xl ">
            <h3 className="text-3xl font-bold py-5 px-5  ">Affordable Pricing</h3>
            <p className="text-gray-700 py-5 px-5  text-xl">Our Windows RDP services offer <br /> competitive and budget-friendly pricing options, <br /> making them accessible to a wider range of users.</p>
          </div>

          <div className="border-1 border-[#3396D3] rounded-xl  flex flex-col gap-5 bg-white shadow-2xl ">
            <h3 className="text-3xl font-bold py-5 px-5 ">Affordable Pricing</h3>
            <p className="text-gray-700 py-5 px-5  text-xl">Our Windows RDP services offer <br /> competitive and budget-friendly pricing options, <br /> making them accessible to a wider range of users.</p>
          </div>

          <div className="border-1 border-[#3396D3] rounded-xl   flex flex-col gap-5 bg-white shadow-2xl ">
            <h3 className="text-3xl py-5 px-5  font-bold ">Affordable Pricing</h3>
            <p className="text-gray-700 py-5 px-5  text-xl">Our Windows RDP services offer <br /> competitive and budget-friendly pricing options, <br /> making them accessible to a wider range of users.</p>
          </div>
        </div>


      </div>



      <div className="flex flex-col gap-5 py-5 px-5 justify-center  ">
        <h3 className="text-3xl text-gray-700 font-bold">Need Expert Help in Managing Your Server?</h3>
        <div className="text-left">
          <p className="text-gray-600 text-xl ">Rest assured and concentrate on the growth of your business while leaving the server technicalities to us. At 99RDP, our dedicated team of professionals is available round-the-clock via email and live chat to address any server-related technical concerns you may encounter. From the initial setup of your dedicated server to ongoing maintenance and monitoring, we handle everything, ensuring your server operates smoothly and efficiently. Your business’s success is our priority, and we are here to provide the support you need every step of the way.</p>
        </div>
        <div className="text-3xl text-gray-700 font-bold">
          <h3>Here are some key highlights of our support:</h3>
        </div>
        <div className="">
          <ul className="flex flex-col gap-3 text-2xl text-gray-600">
            <li>24x7 fully managed support from experts</li>
            <li>Industry's best assistance via email and live chat</li>
            <li>Round-the-clock monitoring</li>
          </ul>
        </div>
        <div className="">
          <button className="bg-[#3396D3] text-white py-4 px-4 hover:bg-blue-900 hover:text-shadow-white rounded-xl shadow-2xl">Ping Our Live Support Agent</button>
        </div>
        <div className='flex justify-end'><img src={Rectangle} alt="" /></div>

      </div>





      {/* yellow page */}
      <div className="flex flex-col gap-5 px-9 py-9 bg-amber-50">
        <div className="flex gap-10">
          <div className="flex flex-col gap-5 py-10 px-10  shadow-2xl rounded-2xl ">
            <h3 className="text-5xl  text-gray-700  font-semibold">Customer StoriesHear <br /> Their Experience</h3>
            <p className="text-2xl">Hear directly from our customers how 99RDP powers <br /> their success with reliable services.</p>
          </div>

          <div>
            <div className="border-1 bg-white border-white rounded-2xl shadow-2xl  px-5 py-5">
              <div><img src={stars} alt="" /></div>
              <p>“Thanks, Trisha, for the amazing support on the 99RDP website! <br /> Your assistance made everything easy and smooth. Great service overall”</p>
              <div>
                <img src={img1} alt="" />
              </div>
            </div>

          </div>
        </div>


        <div className="flex gap-10 ">
          <div className="border-1  bg-white border-white shadow-2xl rounded-2xl px-5 py-5 ">
            <div><img src={stars} alt="" /></div>
            <p>“got an issue with my first purchase. <br /> I by kind support agent named Tabish. Very good RDP service among  hers”</p>
            <div>
              <img src={img2} alt="" />
            </div>
          </div>

          <div className="border-1 rounded-2xl bg-white border-white shadow-2xl px-5 py-5">
            <div><img src={stars} alt="" /></div>
            <p>“I was facing difficulty with signup and chossign the plan. Mr Tabish from Sales department helped me to process order and gave RDP in 5 mintues.I checked and used the RDP and this was amazing.I am more than happy with this company.”</p>
            <div>
              <img src={img2} alt="" />
            </div>
          </div>

        </div>


        <div className="flex gap-10">
          <div className="border-1  bg-white border-white  rounded-2xl shadow-2xl px-5 py-5">
            <div><img src={stars} alt="" /></div>
            <p>
              “13 month using this service. Very cheap but beast performance compare to other huge competitor. I don’t understand when i search on google i don’t see this website on top rank. But trust me, the service and the people very helpful.”
            </p>
            <div>
              <img src={img2} alt="" />
            </div>

          </div>
          <div className="border-1  bg-white border-white shadow-2xl rounded-2xl px-5 py-5">
            <div><img src={stars} alt="" /></div>
            <p>
              “The agent are very supportive and understand what the client need”
            </p>
            <div>
              <img src={img4} alt="" />
            </div>

          </div>

          <div className="border-1  bg-white border-white shadow-2xl rounded-2xl px-5 py-5">
            <div><img src={stars} alt="" /></div>
            <p>
              “I have been using this platform for 3 years now and from then till now, I have been served with nothing but efficiency, consistency and reliance. The customer service is second to non. I’d advice them to keep up with the good work and update. I am sure of the 5 star that I wholeheartedly gave them.”
            </p>
            <div>
              <img src={img4} alt="" />
            </div>
          </div>
        </div>
      </div>



      {/* get started with */}

      <div className="flex flex-col gap-10">





        <div className="flex flex-col gap-5 py-7 justify-center max-auto border-1 ">
          <div className="text-4xl flex justify-center">
            <h3>
              Get Started with Our Dedicated Servers Today!View Plans
            </h3>
          </div>

          <div className="flex gap-5 py-5 justify-center">
            <button className="border-1 py-4 px-4 bg-[#3396D3] text-white">View Plans</button>
            <button className="border-1 py-4 px-4 bg-gray-600 text-white">Talk to an Expert</button>
          </div>
        </div>


        <div className="flex justify-center">
          <h2 className="text-4xl font-bold">Frequently Asked Questions</h2>
        </div>
        <div className="flex flex-col  justify-center gap-5 mx-auto mx-w-md ">
          <div className="border-1 border-gray-100 bg-gray-200 flex justify-center py-3 ">
            <p className="text-2xl font-medium text-gray-600">What is RDP, and how can I buy RDP services?</p>
          </div>
          <div className="border-1  border-gray-100 bg-gray-200 flex justify-center py-3 ">
            <p className="text-2xl font-medium text-gray-600">How can I buy RDP services from your platform?</p>
          </div>
          <div className="border-1  border-gray-100 bg-gray-200 flex justify-center py-3 ">
            <p className="text-2xl font-medium text-gray-600">What are the advantages of purchasing Cheap RDP services?</p>
          </div>
          <div className="border-1  border-gray-100 bg-gray-200 flex justify-center py-3 ">
            <p className="text-2xl font-medium text-gray-600">Can I use Windows RDP on different operating systems?</p>
          </div>
          <div className="border-1  border-gray-100 bg-gray-200 flex justify-center py-3 ">
            <p className="text-2xl font-medium text-gray-600">How secure is the RDP service?</p>
          </div>
          <div className="border-1  border-gray-100 bg-gray-200 flex justify-center py-3">
            <p className="text-2xl font-medium text-gray-600">Is technical support available if I face any issues with the RDP service?</p>
          </div>
          <div className="border-1  border-gray-100 bg-gray-200 flex justify-center py-3">
            <p className="text-2xl font-medium text-gray-600">Can I customize my RDP package to suit my specific requirements?</p>
          </div>
          <div className="border-1  border-gray-100 bg-gray-200 flex justify-center py-3">
            <p className="text-2xl font-medium text-gray-600">Will I experience any downtime with the RDP service?</p>
          </div>
          <div className="border-1  border-gray-100 bg-gray-200  bg-gray-100flex justify-center py-3">
            <p className="text-2xl font-medium text-gray-600">Do you handle the setup and maintenance of dedicated servers for RDP?</p>
          </div>
          <div className="border-1  border-gray-100 bg-gray-200 flex justify-center py-3">
            <p className="text-2xl font-medium text-gray-600">Is there a refund policy for RDP services?</p>
          </div>

        </div>

        <div className=" text-gray-600 pt-5 flex justify-center py-3">
          <p className="text-xl font-medium text-gray-600">Check Out our Other Services Which Might Suit Your Needs</p>
        </div>

        -</div>




      <div className="flex flex-col gap-10 bg-pink-100  py-10 px-10 ">

        <div className="flex justify-center gap-20">
          <div className='  '>
            <img src={moon1} alt="" />
          </div>
          <div className='flex flex-col gap-5'>
            <h3 className="text-3xl font-bold ">Nvidia GPU Dedicated Servers</h3>
            <p>Harness the power of Nvidia GPUs with dedicated servers, <br /> optimized for accelerated processing in AI, machine learning, rendering, <br /> and gaming applications, ensuring superior performance and efficiency.</p>
            <div>   <button className="bg-[#3396D3] text-white py-3 px-3 border rounded-xl ">View GPU Dedicated Plans</button>  </div>

          </div>
        </div>

        <div className='flex justify-center gap-20'>
          <div className='flex flex-col gap-5'>
            <h3 className="text-3xl font-bold ">24×7 Streaming Dedicated Servers</h3>
            <p>Experience non-stop streaming with our 24×7 dedicated servers. <br /> Reliable and high-quality performance for content creators and media platforms, <br /> ensuring uninterrupted access to your content around the clock.</p>
            <div>  <button className="bg-[#3396D3] text-white py-3 px-3 border rounded-xl " >View Streaming Dedicated Plans</button> </div>

          </div>
          <div>
            <img src={moon2} alt="" />
          </div>
        </div>

        <div className='flex justify-center gap-20'>
          <div>
            <img src={moon3} alt="" />
          </div>
          <div className='flex flex-col gap-5'>
            <h3 className="text-3xl font-bold ">Next-Gen Rendering Dedicated Servers</h3>
            <p>Engineered to turbocharge rendering tasks, these servers empower designers, <br /> architects, and visual artists to effortlessly create breathtaking visuals and <br /> animations with remarkable speed and precision, revolutionizing your creative workflow like never before.</p>
            <div>
              <button className="bg-[#3396D3] text-white py-3 px-3 border rounded-xl ">View Rendering Server Plans</button>
            </div>
          </div>
        </div>

      </div>




      {/* last */}



      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-10">
          <h3 className="font-bold text-4xl flex justify-center">Unique Features of 99RDP: Standing Out Among Remote Desktop Services </h3>
          <p className="flex justify-center text-gray-700 font-medium text-xl">Regardless of the service you select, we assure you of the finest server experience with our offerings.</p>
        </div>

        <div className="flex  py-10 px-10 max-w-10xl   gap-15">
          <div className="border-1  py-5 px-5 flex gap-5 justify-center shadow-2xl">
            <h3 className="text-3xl font-semibold">
              VPS Server (Virtual Private Server)
            </h3>
            <p>
              A Virtual Private Server (VPS) is a portion of a dedicated physical server divided using virtualization technology. Each VPS operates independently with its own dedicated resources and can run different operating systems, making it versatile for various purposes. By opting for a VPS, you avoid the burden of managing the main server. We take charge of maintaining the server’s stability and security, allowing you to concentrate on your business and save valuable time. With Our Windows VPS Plan, you can install a custom operating system on your Windows RDP Plans.
            </p>
          </div>
          <div className="border-1 px-5 py-5 flex gap-5 justify-center shadow-2xl">
            <h3 className="text-3xl font-semibold">
              RDP Server (Remote Desktop Server)
            </h3>
            <p>
              Remote Desktop Protocol (RDP) is a Microsoft-developed protocol that facilitates a graphical user interface for connecting to another Windows computer. At our service, we offer a Windows RDP server equipped with pre-installed software. Our platform ensures optimized and encrypted remote desktop connections, safeguarding your privacy and concealing your IP location. By using our service, you can browse the internet anonymously, host Windows scripts/programs online, and enjoy various benefits. We have a large range of RDP Plans. Checkout our plans to Buy RDP.
            </p>
          </div>
          <div className="border-1 px-5 py-5 flex gap-5 justify-center shadow-2xl ">
            <h3 className="text-3xl font-semibold">
              Dedicated Server (Bare-Metal Server)
            </h3>
            <p>
              A dedicated server is an ideal solution for large institutions and organizations, offering substantial and exclusive computing resources comparable to a high-performance physical computer. Its key advantage lies in the ability to tailor hardware configurations precisely to meet specific service requirements. As the entire hardware is exclusively allocated to one user, the server allows for partitioning using virtualization technologies like VMware or KVM, enabling the creation of multiple virtual servers with different Linux and Windows operating systems.
            </p>
          </div>

        </div>

      </div>

      <div className="bg-gray-300 flex justify-center gap-10 py-5 px-5 pb-5">
        <Link to={"/"} className='px-2 py-0.5  '><div className="text-4xl"><span className="text-[#3396D3]">RDP</span>99</div></Link>
        <div className="flex justify-center">icon</div>
        <div className=" flex justify-end ">
          <ul className=" flex justify-evenly gap-5">
            <li className=" hover:text-[#3396D3] " >About</li>
            <li className="  hover:text-[#3396D3] ">Affiliate</li>
            <li className="  hover:text-[#3396D3] ">Blog</li>
            <li className="  hover:text-[#3396D3]">Contact</li>
            <li className="  hover:text-[#3396D3]">FQAs</li>
            <li className="  hover:text-[#3396D3] ">Reseller</li>
          </ul>
        </div>
      </div>



    </div>
  )
}
export default Home