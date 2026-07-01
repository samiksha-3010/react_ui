

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

import bannerDesk from "../assets/images/slider/bannerdesslider03.webp";
import bannerMob from "../assets/images/slider/mobile10.webp";
import logo from "../assets/images/logo02.png";
import element from "../assets/images/Elementw.png";
import "../assets/style/home.css";
import Kasara from "./Kasara";
import Highlight from "./Highlight";
import Overview from "./Overview";
import Amenities from "./Amenities";
import Location from "./Location";
import About from "./About";
import Contact from "./Contact";

const Home = () => {
  const bannerRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.to("body", { duration: 0.5, overflow: "hidden" }) // lock scroll

      // Fade in logo + banner text
      .fromTo(
        ".bannerCenter",
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 1, ease: "power3.inOut" },
        0.5
      )

      // Hold logo
      .to(".bannerCenter", { opacity: 1, duration: 2.5 }, 1.5)

      // Fade out loader spans
      .to(
        ".loadingScreen span",
        { opacity: 0, duration: 0.8, stagger: 0.3, ease: "power1.inOut" },
        3
      )

      // Slide loader screen away
      .to(
        ".loadingScreen",
        {
          autoAlpha: 0,
          clipPath: "inset(0% 100% 0% 0%)",
          duration: 1.5,
          ease: "power2.inOut",
          onComplete: () => {
            if (bannerRef.current) bannerRef.current.style.height = "auto";
          },
        },
        3.5
      )

      // Unlock scroll
      .to("body", { overflow: "visible", duration: 0.5 }, 5);
  }, []);

  return (
    <div>
      <section id="banner" ref={bannerRef}>
        {/* ------------------ LOADER ------------------ */}
        <div className="loadingScreen">
          <div className="loaderAnimation">
            <div className="sliderGreen"></div>
          </div>

          {/* Loader spans (optional stacked effect) */}
          {/* {[...Array(3)].map((_, i) => (
            <span key={i}></span>
          ))} */}

          {/* Centered Logo + Text */}
          <div className="bannerCenter">
        <img src={element} alt="Decorative Element Top" className="elementTop" loading="lazy" />
            <a href="/" className="logoLink">
              <img src={logo} alt="Logo" className="logoImg" />
            </a>
         <img src={element} alt="Decorative Element Top" className="elementTop" loading="lazy" />
           
            <h5 className="text-white">LAND IS THE NEW GOLD.</h5>
          </div>
        </div>

        {/* ------------------ Banner Images ------------------ */}
        <div className="banner1">
          <img
            src={bannerDesk}
            className="d-lg-block d-none w-100"
            alt="Desktop Banner"
          />
          <img
            src={bannerMob}
            className="d-lg-none d-block w-100"
            alt="Mobile Banner"
          />
        </div>
      </section>

      {/* ------------------ Page Sections ------------------ */}
      <Kasara />
      <Highlight />
      <Overview />
      <Amenities />
      <Location />
      <About />
      <Contact />
    </div>
  );
};

export default Home;