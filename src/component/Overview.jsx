import React, { useEffect } from "react";
import "../assets/style/overview.css";

// AOS Import
import AOS from "aos";
import "aos/dist/aos.css";

// Import images
import element02 from "../assets/images/element02.png";
import aboutBellevie from "../assets/images/aboutbellevie.jpg";

const Overview = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section
      className="moreInfromation-wrp py-lg-0 py-5"
      id="Aboutbellevue"
      data-aos="fade-up" 
    >
      <div className="row g-0">
        {/* Left Side */}
        <div
          className="col-lg-6 col-md-12 col-12"
          data-aos="fade-right"
        >
          <div className="moreInfromation-rhs" >
            <div className="About belle vie-left">
              <div
                className="common-ttlenew brown justify-content-center"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <h2>A Beautiful Life</h2>

                <div className="text-center">
                  <img
                    src={element02}
                    className="img-fluid"
                    style={{ width: 140, height: "auto" }}
                    alt="Element"
                  />
                </div>

                <p className="common-ttle brown text-center mt-3 anim">
                  SECOND HOMES IN KASARA:
                  <br />
                  THE CITY’S MOST BEAUTIFUL EXIT STRATEGY.
                </p>
              </div>

              {/* Mobile Image */}
              <div
                className="moreInfromation-lhs reveal d-block d-lg-none my-4"
                data-aos="zoom-in"
              >
                <img
                  src={aboutBellevie}
                  width="100%"
                  alt="Belle Vie"
                  loading="lazy"
                />
              </div>

              <div
                className="getintouchRight anim mt-0"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <p
                  className="bingepara pt-lg-1 pt-4"
                  style={{ textAlign: "justify", color: "#fff" }}
                >
                  Kasara is well on its way to being the city’s preferred
                  destination for second homes. It’s close to and well-connected
                  to Mumbai and offers a pristine landscape of natural beauty
                  with lush green views. Nestled in this idyllic setting,
                  discover an expansive gated community, Belle Vue. The best time
                  to make this beautiful life yours is right now.
                </p>

                {/* Investment Points */}
                <div className="row aboutuscount text-center justify-content-center py-0">
                  {[
                    "Gated Community With Separate 7/12 Extracts For Individual Plots",
                    "Town Planning Approval Secured From ADTP, Thane",
                    "Quality Infrastructure Arrangements Assured",
                    "Timely Possession Guaranteed",
                    "Excellent Investment Opportunity",
                  ].map((text, idx) => (
                    <div
                      key={idx}
                      className="col-lg-6 col-6 my-2 boxcard text-center"
                      data-aos="fade-left"
                      data-aos-easing="linear"
                      data-aos-duration="600"
                      data-aos-delay={150 + idx * 100}
                    >
                      <div className="counterbg p-1 rounded-3 h-100">
                        <span>
                          <strong>{text}</strong>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side (Large screen image) */}
        <div
          className="col-lg-6 col-md-12 col-12"
          data-aos="fade-left"
        >
          <div className="moreInfromation-lhs reveal d-none d-lg-block">
            <img
              src={aboutBellevie}
              width="100%"
              alt="Belle Vie"
              className="h-100"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Overview;