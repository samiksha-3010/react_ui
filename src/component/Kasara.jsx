
import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/style/kasara.css";

// Import images
import decorategreen from "../assets/images/decorategreen.png";
import element01 from "../assets/images/element01.png";
import samridhi from "../assets/images/dev/samridhi.webp";
// import khardi from "../component/images/dev/khardi.webp";
import hotel from "../assets/images/dev/hotel.webp";
import mumbainashik from "../assets/images/dev/mumbainashik.webp";
import highway8lane from "../assets/images/dev/8-lane.webp";
import expansion from "../assets/images/dev/expansion.webp";

const Kasara = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  const sliderItems = [
    { img: samridhi, alt: "Samruddhi Expressway", title: "Samruddhi Expressway" },
    // { img: khardi, alt: "Proposed MIDC at Khardi", title: "Proposed MIDC  at Khardi" },
    { img: hotel, alt: "Upcoming Hotel Chains", title: "Upcoming Hotel Chains: ITC, Hyatt And Club Mahindra" },
    { img: mumbainashik, alt: "Mumbai-Nashik Highway Logistic Hub", title: "Mumbai-Nashik Highway Logistic Hub" },
    { img: highway8lane, alt: "8-lane Mumbai-Nashik Highway", title: "8-lane Mumbai-Nashik Highway" },
    { img: expansion, alt: "Expansion of Kasara Railway Station", title: "Expansion of Kasara Railway Station" },
  ];

  return (
    <section id="whykasara" className="section-spacing">

      <div className="container-fluid p-0 m-0">

        {/* Decorative Image */}
        <img
          src={decorategreen}
          className="decorategreen roatateelement"
          alt="Decorative"
          data-aos="fade-right"
        />

        <div className="row">
          <div className="col-12 text-center px-3 px-md-4 py-3">

            <h2 data-aos="fade-up">Why Kasara</h2>

            <div className="text-center">
              <img
                src={element01}
                className="img-fluid"
                style={{ width: "140px", height: "auto" }}
                alt="Element"
                data-aos="zoom-in"
                data-aos-delay="100"
              />
            </div>

            <p
              className="common-ttle brown text-center mt-3 anim"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Kasara Is Among The Top 3 Emerging Destinations For Plotted
              Developments In India.
              <br />
              *Source: CRE Matrix Report
            </p>

          </div>
        </div>

        {/* Slider Section */}
        <div
          className="kasara-slider-wrapper px-2 px-md-3"
          data-aos="fade-up"
          data-aos-delay="300"
        >

          <Swiper
            modules={[Pagination, Navigation]}
            spaceBetween={15}
            slidesPerView={1}
            loop={false}
            pagination={{ clickable: true }}
            navigation={{
              prevEl: ".swiper-button-prev-custom",
              nextEl: ".swiper-button-next-custom",
            }}
            className="mySwiper py-xl-2"
            breakpoints={{
              576: { slidesPerView: 1, spaceBetween: 15 },
              768: { slidesPerView: 2, spaceBetween: 20 },
              992: { slidesPerView: 3, spaceBetween: 20 },
            }}
          >

            {sliderItems.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="item newitem">
                  <picture className="hover-effect">
                    <img
                      src={item.img}
                      className="card-img"
                      alt={item.alt}
                      loading="lazy"
                    />
                  </picture>

                  <div className="card-img-overlay">
                    <h5
                      className="card-title blur-bg justify-content-center background-pulse"
                      data-aos="fade-up"
                      data-aos-delay="150"
                      dangerouslySetInnerHTML={{ __html: item.title }}
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}

          </Swiper>

          {/* Custom Navigation Buttons */}
          <div className="swiper-navigation-bottom">
            <div className="swiper-button-prev-custom">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </div>

            <div className="swiper-button-next-custom">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Kasara;