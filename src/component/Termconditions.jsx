import React, { useEffect } from "react";

import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/style/privacypolicy.css";
import Navbar from "./Navbar";



const Termconditions = () => {
  // Optional: Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Top Navbar */}
      <Navbar/>

      {/* Main Section */}
      <section id="privacypolicy" className="text-light py-5 mt-4">
        <div className="container">
          <div className="row">
            <div className="col-lg-11 mx-auto">
              <div className="text-center">
                <h1 className="display-4 mb-4 underline">Term Conditions</h1>
                <p className="lead mb-4">
               Rustomjee (that is, our subsidiaries, our ultimate holding company and its subsidiaries) ("we", "our", "us") are committed to protecting and respecting your privacy. This privacy policy (together with our terms of use and any other documents referred to on it) sets out the basis on which any personal data we collect from you, or that you provide to us, will be processed by us. Please read the following carefully to understand our views and practices regarding your personal data and how we will treat it. By visiting www.rustomjee.com or any other of our websites / mobile applications to which this privacy policy applies ("Sites") or otherwise providing us with information you are accepting and consenting to the practices described in this policy. We May Collect And Process The Following Data About You:
                </p>

                   <p className="lead mb-4">

                    Information you give us. You may give us information about you by filling in forms on our sites, or by submitting your CV, or by corresponding with us by phone, e-mail or otherwise or, by you interacting with any of our business partners, suppliers or sub-contractors (including estate agents, sales agents and our professional advisors) engaged on our behalf. This includes information you provide when you register to use our sites, subscribe to our service, email us, arrange property viewings with us, request brochures from us, complete an enquiry form, provide your CV and when you report a problem with our sites. The information you give us may include your name, address, e-mail address, phone number and any other information relevant to your enquiry or request for information or services which we may request and you may choose to provide to us from time to time
                   </p>


   <p className="lead mb-4">

    Information we collect about you. We may automatically collect: technical information, including the IP address, your login information, browser type and version, time zone setting, browser plug-in types and versions, operating system and platform; and information about your visit, including the full URL clickstream to, through and from our sites; materials you viewed or searched for; page response times, download errors, length of visits to certain pages, page interaction information, and methods used to browse away from the page and any phone number used to call our customer service number.
   </p>
               

                  <p className="lead mb-4">
                    Information we receive from other sources. We may receive information about you if you use our sites or the other services we provide. In this case we will have informed you when we collected that data that it may be shared internally and combined with data collected on our sites. We also work closely with third parties (including, for example, business partners, sub-contractors in technical, payment and delivery services, advertising networks, analytics providers, search information providers, credit reference agencies) and may receive information about you from them.
                  </p>

              
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Termconditions;