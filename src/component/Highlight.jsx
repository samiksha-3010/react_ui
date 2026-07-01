
import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/style/highlight.css";

import decorateWhite from "../assets/images/decoratewhite.png";
import element02 from "../assets/images/element02.png";

import bb01 from "../assets/images/white/01.png";
import bb02 from "../assets/images/white/02.png";
import bb03 from "../assets/images/white/03.png";
import bb04 from "../assets/images/white/04.png";
import bb05 from "../assets/images/white/05.png";
import bb06 from "../assets/images/white/06.png";
import bb07 from "../assets/images/white/07.png";
import bb08 from "../assets/images/white/08.png";
import bb09 from "../assets/images/white/09.png";

const Highlight = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out"
    });
  }, []);

  const slides = [
    { img: bb01, title: "Spread over 88 picturesque acres" },
    { img: bb02, title: "1000 feet above sea level" },
    { img: bb03, title: "Breathtaking views of the Sahyadri hills, valleys and forests" },
    { img: bb04, title: "Year-round pleasant climate - misty monsoons, cool winters and breezy summers" },
    { img: bb05, title: "40% open spaces filled with native flowers and fruit trees" },
    { img: bb06, title: "Close to Igatpuri and several tourist spots" },
    { img: bb07, title: "Eco-friendly, sustainable architecture and planning" },
    { img: bb08, title: "Top-of-the-line infrastructure and amenities" },
    { img: bb09, title: "AQI ranging between 50 -75" },
  ];

  return (
    <section id="highlights" className="bannerBottom">

      <img
        src={decorateWhite}
        className="decorategreen roatateelement"
        alt="Decorative"
        data-aos="fade-left"
      />

      <div className="container text-center">

        <h2
          className="common-ttlenew text-white mb-4"
          data-aos="fade-up"
        >
          Belle Vue: An 88 Acre Gated Community With Villa Plots
        </h2>

        <div className="text-center mb-4" data-aos="zoom-in">
          <img
            src={element02}
            className="img-fluid"
            style={{ width: 140 }}
            alt="Element"
          />
        </div>
<div className="mb-5 text-center" data-aos="fade-up" data-aos-delay="200">
  <a   href="#" data-bs-toggle="modal" data-bs-target="#enqueryFormPopup" className="eliteBtn" id="overEnquireNow">
    Schedule a Private Tour
  </a>
</div>
        {/* Schedule Button */}
        {/* <div className="mb-5" data-aos="fade-up" data-aos-delay="200">
          <a className="commonBt highlightBtn" id="overEnquireNow">
            <span><strong>Schedule a Private Tour</strong></span>
          </a>
        </div> */}

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={3}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{
            clickable: true,
            el: ".custom-pagination"
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            576: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
          }}
          className="highlightSwiper"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          {slides.map((slide, idx) => (
        <SwiperSlide key={idx}>
  <div className="bbCards text-center">
    <div className="bbItem">
      <div className="bbicon mb-3">
        <img src={slide.img} alt={`Slide ${idx + 1}`} loading="lazy" />
      </div>

      <h5 className="text-white py-2">{slide.title}</h5>
    </div>
  </div>
</SwiperSlide>

          ))}
        </Swiper>

        {/* Custom Pagination Bottom */}
        <div className="custom-pagination mt-4"></div>

      </div>
    </section>
  );
};

export default Highlight;
