import React from "react";
import clientLogo from "../assets/images/clientlogo01.png";
import qrCode from "../assets/images/QR-Code.webp";
import "../assets/style/footer.css";

const Footer = () => {
  return (
    <section id="footer">
      <div className="container">
        <div className="row justify-content-lg-between">
          <div className="col-xl-12 col-lg-12 col-md-12 col-12">
            <div className="mb-3 text-center">
              <div className="superb-logo">
                <img src={clientLogo} alt="client logo" loading="lazy" />
              </div>
            </div>
            <div className="HeadOffice text-center">
              <p>
                <strong>Site Address :</strong> Rustomjee Belle Vue, Village
                Mokhavane, Taluka-Shahapur, Kasara, Maharashtra - 421602, India.
              </p>
            </div>
          </div>
        </div>
        <div className="row footerdisborder">
          <div className="col-lg-5 col-12">
            <div className="maharera">
              <div className="qr mb-lg-0 mb-3" style={{ display: "contents" }}>
                <img
                  src={qrCode}
                  alt="QR Code"
                  style={{ width: "100px", margin: "0px 5px" }}
                  loading="lazy"
                />
              </div>
              <div className="MahaRERA mt-3">
                <p className="bor-bottom">
                  Rustomjee Belle Vue
                  <br />
                  MahaRERA Number : <span>P51700077224</span> available on the
                  website{" "}
                  <a
                    href="https://maharera.mahaonline.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                   style={{ color: "#000", textDecoration: "none" }}>
                    https://maharera.mahaonline.gov.in/
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-7 col-12">
            <p className="disclamiersize text-lg-start text-center">
              Disclaimer - All layouts, locations, plans, specifications, designs, elevations, features, amenities, facilities, services, product/equipment types and brands mentioned are indicative of the kind of development proposed in this Project and its finality is subject to the approval of the respective authorities or as required by the Promoter/Developer in the interest of continuous improvement, without prior notice or obligation. Minor variations (+/- 3%) in actual carpet areas may occur as a result of design/construction variances, finishing tolerances. The pictures/images and perspective views of the premises/building/ layout are an artist's impression of the development and for representational purposes only and are not a part of actual deliverables. Furniture, soft furnishing, gadgets, etc. are not part of the offering. The details, pictures and images contained in the leaflets, brochures or any other printed material does not constitute an offer and/or contract of any type between the Promoter/Developer and the Purchaser. Any prospective sale shall be governed by the terms and conditions of agreement for sale to be entered into between the parties and the recipient shall refer the MahaRERA Project Site for complete details
            </p>
          </div>
        </div>

        <h6 className="text-center mb-2 digitalpartner">
          Digital Marketing Partner : SSV Technologies
        </h6>

        <h6 className="text-center d-none d-lg-block pb-4 digitalpartner">
          © 2026 All Rights Reserved{" "}
          <a
            href="/bellevue_react/privacy-policy"
            style={{ color: "#000", textDecoration: "underline" }}
          >
            Privacy Policy
          </a>{" "}
          |{" "}
          <a
            href="/bellevue_react/term-condition"
            style={{ color: "#000", textDecoration: "underline" }}
          >
            Terms & Conditions
          </a>
        </h6>

        <h6 className="text-center d-lg-none d-block digitalpartner">
          © 2026 All Rights Reserved
        </h6>

        <h6 className="text-center d-lg-none d-block pb-4 digitalpartner">
          <a
            href="/bellevue_react/privacy-policy"
            style={{ color: "#000", textDecoration: "underline" }}
          >
            Privacy Policy
          </a>{" "}
          |{" "}
          <a
            href="/bellevue_react/term-condition"
            style={{ color: "#000", textDecoration: "underline" }}
          >
            Terms & Conditions
          </a>
        </h6>
      </div>
    </section>
  );
};

export default Footer;
