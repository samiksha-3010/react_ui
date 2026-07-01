import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/style/about.css";

import element01 from "../assets/images/element01.png";

const AboutDeveloper = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <section id="aboutDeveloper">
      <div className="container">
        <div className="aboutDeveloper-inner">

          {/* HEADING */}
          <div className="row">
            <div className="col-12 text-center">
              <div
                className="common-ttlenew brown"
                data-aos="fade-up"
              >
                <h2>About Rustomjee</h2>
              </div>

              <div data-aos="zoom-in">
                <img src={element01} alt="divider" />
              </div>

              <p
                className="aboutDeveloper-desc"
                data-aos="fade-up"
                data-aos-delay="150"
              >
                Since 1996, Rustomjee has transformed millions of square feet of
                the city into premium townships, luxury gated estates, corporate
                parks, retail spaces, standalone landmarks and affordable homes.
                Built into our blueprints are ideas for a happier, healthier,
                more connected world.
              </p>
            </div>
          </div>

          {/* STATS */}
          <div className="aboutDeveloper-details">
            <div className="row">

              {[
                { value: "17000+", label: "homes" },
                   { value: "300+", label: "buildings" },
                { value: "25+", label: "mn. sq. ft. delivered" },
             
                { value: "44+", label: "mn. sq. ft. in pipeline" },
              ].map((item, index) => (
                <div
                  className="col-lg col-6"
                  key={index}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="infoNos">
                    <h3>{item.value}</h3>
                    <p>{item.label}</p>
                  </div>
                </div>
              ))}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutDeveloper;
