
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/style/location.css";

// Images
import decorateWhite from "../assets/images/decoratewhite.png";
import element02 from "../assets/images/element02.png";
import locDesktop from "../assets/images/loc040.webp";
import locMobile from "../assets/images/mobloc040.webp";

const Location = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <section id="location" data-aos="fade-up">
      {/* Decorative */}
      <img
        src={decorateWhite}
        className="decorategreen roatateelement"
        alt="Decorative"
        data-aos="fade-down"
        data-aos-delay="100"
      />

      <div className="container">
        <div className="row justify-content-center">

          {/* Heading */}
          <div
            className="common-ttlenew text-center mb-2"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            <h2>Project Location</h2>
          </div>

          {/* Divider */}
          <div
            className="text-center"
            data-aos="zoom-in"
            data-aos-delay="250"
          >
            <img src={element02} alt="Element" style={{ width: 140 }} />
          </div>

          {/* Subtitle */}
          <p
            className="common-ttle text-center mt-3"
            data-aos="fade-up"
            data-aos-delay="350"
          >
            98 km from the city. A world away from the ordinary.
          </p>

          <div className="row align-items-center mt-4">

            {/* LEFT – ACCORDION */}
            <div
              className="col-lg-5 order-2 order-lg-1"
              data-aos="fade-right"
              data-aos-delay="400"
            >
              <div className="accordion" id="accordionExample">

                <div className="accordion-item" data-aos="fade-up" data-aos-delay="450">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseOne"
                    >
                      LOCATION ADVANTAGES
                    </button>
                  </h2>
                  <div
                    id="collapseOne"
                    className="accordion-collapse collapse show"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      <ul className="locationList">
                        <li>Mumbai <span>98 km</span></li>
                        <li>Thane <span>79 km</span></li>
                        <li>Mumbai Nashik Highway <span>2 km</span></li>
                        <li>Nashik <span>68 km</span></li>
                        <li>Igatpuri <span>22 km</span></li>
                        <li>Kasara Railway Station <span>2 km</span></li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="accordion-item" data-aos="fade-up" data-aos-delay="550">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseTwo"
                    >
                      SCENIC GETAWAYS NEARBY
                    </button>
                  </h2>
                  <div
                    id="collapseTwo"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      <ul className="locationList">
                        <li>Igatpuri <span>19.7 km</span></li>
                        <li>Ashoka Waterfall <span>14.4 km</span></li>
                        <li>Kasara Ghat <span>5.6 km</span></li>
                        <li>Bhatsa Dam <span>27.1 km</span></li>
                        <li>Bhavali Dam <span>32.5 km</span></li>
                        <li>Tansa Dam <span>36.9 km</span></li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="accordion-item" data-aos="fade-up" data-aos-delay="650">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseThree"
                    >
                      UPCOMING REPUTED HOTEL CHAINS
                    </button>
                  </h2>
                  <div
                    id="collapseThree"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      <ul className="locationList">
                        <li>Hyatt</li>
                        <li>ITC</li>
                        <li>Club Mahindra</li>
                      </ul>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT – MAP */}
            <div
              className="col-lg-7 order-1 order-lg-2 text-center"
              data-aos="fade-left"
              data-aos-delay="500"
            >
              <div className="d-none d-lg-block" data-aos="zoom-in" data-aos-delay="600">
                <img src={locDesktop} className="img-fluid" alt="Map" />
              </div>
              <div className="d-lg-none" data-aos="zoom-in" data-aos-delay="600">
                <img src={locMobile} className="img-fluid" alt="Map Mobile" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
