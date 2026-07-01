import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "../assets/style/amenities.css";
// import "../component/style/amenities.css";

// Images
import decorateGreen from "../assets/images/decorategreen.png";
import element01 from "../assets/images/element01.png";
import velly08 from "../assets/images/velly08.webp";
import club07 from "../assets/images/club07.webp";
import amen003 from "../assets/images/amenities/003.webp";
import amen004 from "../assets/images/amenities/004.webp";
import amen005 from "../assets/images/amenities/005.webp";
import villas06 from "../assets/images/villas06.webp";
import amen030 from "../assets/images/amenities/030.webp";
import nextIcon from "../assets/images/next.svg";
import prevIcon from "../assets/images/prev.svg";

const slides = [
  { img: velly08, alt: "Valley Vista Clubhouse" },
  { img: club07, alt: "Club Amenity" },
  { img: amen003, alt: "Amenity 3" },
  { img: amen004, alt: "Amenity 4" },
  { img: amen005, alt: "Amenity 5" },
  { img: villas06, alt: "Amenity 6" },
  { img: amen030, alt: "Canal" },
];

const Amenities = () => {
  return (
    <section id="Amenities">
      <div className="container-fluid">
        <img src={decorateGreen} className="decorategreen roatateelement" alt="" />

        <div className="row align-items-center">
          {/* Left */}
          <div className="col-lg-3 text-center mb-4 mb-lg-0">
            <div className="ProjectAmenitiesLeft">
              <h2 className="common-ttlenew brown">Amenities</h2>
              <img src={element01} alt="" width={140} />
              <p className="common-ttle brown mt-3">
                Two grand clubhouses of 31,000 sq.ft. hosting a number of lifestyle amenities.
              </p>
            </div>
          </div>

          {/* Right - Swiper */}
          <div className="col-lg-9">
            <Swiper
              modules={[Navigation]}
              loop
              navigation={{
                nextEl: ".leisureSlider-next",
                prevEl: ".leisureSlider-prev",
              }}
              breakpoints={{
                320: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 1.5,
                  spaceBetween: 15,
                },
                1366: {
                  slidesPerView: 1.5,
                  spaceBetween: 20,
                },
              }}
            >
              {slides.map((slide, index) => (
                <SwiperSlide key={index}>
                  <div className="galleryImg">
                    <img src={slide.img} alt={slide.alt} loading="lazy" />
                  </div>
                </SwiperSlide>
              ))}

              {/* Custom Navigation */}
              <div className="swiper-button-prev leisureSlider-prev">
                <img src={prevIcon} alt="Prev" />
              </div>
              <div className="swiper-button-next leisureSlider-next">
                <img src={nextIcon} alt="Next" />
              </div>
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;
