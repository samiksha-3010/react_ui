import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from "react-router-dom";
import Home from './component/Home';
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import Kasara from './component/Kasara';
import Highlight from './component/Highlight';
import Overview from './component/Overview';
import Amenities from './component/Amenities';
import Location from './component/Location';
import About from './component/About';
import Contact from './component/Contact';
import Login from './component/Login';
import Privacypolicy from './component/Privacypolicy';
import Termconditions from './component/Termconditions';
import Thankyou from './component/Thankyou';
import { initTracking } from './utils/initTracking';


function App() {
 initTracking()


  return (
    <div className="App">
      <Navbar/>
     <div class="vertical-btn">
  <a href="#" data-bs-toggle="modal" data-bs-target="#enqueryFormPopup">
    Schedule a Private Tour
  </a>
</div>
       <Routes>
     <Route path="/" element={<Home/>} />
        <Route path="/kasara" element={<Kasara/>} />
           <Route path="/hightlight" element={<Highlight/>} />
              <Route path="/overview" element={<Overview/>} />
                < Route path='/amenities' element={<Amenities/>}/>
                  < Route path='/location' element={<Location/>}/>
                  < Route path='/about' element={<About/>}/>
                  < Route path='/contact' element={<Contact/>}/>
                  < Route path='/privacy-policy' element={<Privacypolicy/>}/>
                  < Route path='/term-condition' element={<Termconditions/>}/>
                  < Route path='/thank-you' element={<Thankyou/>}/>

       </Routes>
       <Footer/>
       <Login/>
  {/* Mobile-only Enquire Now button */}
<div className="mobile-enquire d-block d-lg-none">
  <a href="#" data-bs-toggle="modal" data-bs-target="#enqueryFormPopup">
    <div className="enquieymb pricepop p-2">
      <div className="buttonshine">
        <h5 className="mbenquiry text-center" id="mobenquire">
          Enquire Now
        </h5>
      </div>
    </div>
  </a>
</div>
    </div>
  )
}

export default App
