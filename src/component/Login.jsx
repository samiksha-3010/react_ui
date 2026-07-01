
// import React, { useEffect, useRef, useState } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import intlTelInput from "intl-tel-input";
// import "intl-tel-input/build/css/intlTelInput.css";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import "../assets/style/login.css";

// // Images
// import logo from "../assets/images/logo02.png";
// import PopDeskImage from "../assets/images/popdeskimage002.webp";
// import PopMobImage from "../assets/images/popmobimage002.webp";

// const Login = () => {
//   const phoneRef = useRef(null);
//   const itiRef = useRef(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     consent: true,
//   });

//   // ================= INIT =================
//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });

//     if (phoneRef.current) {
//       itiRef.current = intlTelInput(phoneRef.current, {
//         initialCountry: "in",
//         separateDialCode: false, // hide +91 prefix in input
//         nationalMode: true,       // input shows only local number
//         allowDropdown: true,      // flag dropdown still visible
//         autoPlaceholder: "polite",
//         utilsScript:
//           "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.19/js/utils.js",
//       });
//     }
//   }, []);

//   // ================= HANDLE CHANGE =================
//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
//   };

//   // ================= GET UTM PARAMETERS =================
//   const getUTMParams = () => {
//     const params = new URLSearchParams(window.location.search);
//     return {
//       utm_source: params.get("utm_source"),
//       utm_medium: params.get("utm_medium"),
//       utm_campaign: params.get("utm_campaign"),
//       utm_term: params.get("utm_term"),
//       utm_content: params.get("utm_content"),
//       utm_sub_source: params.get("utm_sub_source"),
//       Lead_Keyword: params.get("Lead_Keyword"),
//       Lead_Placement: params.get("Lead_Placement"),
//       Lead_Device: params.get("Lead_Device"),
//       utm_adcreative: params.get("utm_adcreative"),
//       utm_adset: params.get("utm_adset"),
//       gclid: params.get("gclid"),
//     };
//   };

//   // ================= HANDLE SUBMIT =================
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const name = formData.name.trim();
//     const email = formData.email.trim();

//     if (!name) return toast.error("Name is required");
//     if (!email) return toast.error("Email is required");

//     // Phone validation: get only local number (last 10 digits)
//     let rawNumber = phoneRef.current.value.replace(/\D/g, "");
//     if (!rawNumber) return toast.error("Mobile number is required");

//     const last10Digits = rawNumber.slice(-10);
//     if (!/^[6-9]\d{9}$/.test(last10Digits))
//       return toast.error("Enter a valid 10-digit Indian mobile number");

//     const payload = {
//       name,
//       email,
//       mobile: last10Digits,
//       ...getUTMParams(),
//     };

//     console.log("📌 Payload:", payload);

//     try {
//       const res = await fetch("http://localhost:5000/api/contact", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) throw new Error("API Error");

//       await res.json();
//       toast.success("Form submitted successfully!");
//       setFormData({ name: "", email: "", consent: true });
//       if (phoneRef.current) phoneRef.current.value = "";
//     } catch (err) {
//       console.error("❌ API ERROR:", err);
//       toast.error("Failed to submit form");
//     }
//   };

//   // ================= RENDER =================
//   return (
//     <>
//       <div className="modal fade" id="enqueryFormPopup" tabIndex="-1">
//         <div className="modal-dialog modal-dialog-centered">
//           <div className="modal-content customModal">
//             <button
//               type="button"
//               className="btn-close Close_btn"
//               data-bs-dismiss="modal"
//             ></button>
//             <div className="modal-body p-0">
//               <div className="row g-0">
//                 {/* LEFT IMAGE */}
//                 <div className="col-lg-6 d-none d-lg-block">
//                   <img src={PopDeskImage} className="imgheight" alt="popup" />
//                 </div>
//                 <div className="col-12 d-block d-lg-none">
//                   <img src={PopMobImage} className="imgheight" alt="popup" />
//                 </div>

//                 {/* FORM */}
//                 <div className="col-lg-6 formSection p-3">
//                   <div className="poplogo text-center mb-4">
//                     <img src={logo} width="110" alt="logo" />
//                   </div>

//                   <h4 className="formheading">Get In Touch</h4>

//                   <form onSubmit={handleSubmit}>
//                     <div className="row">
//                       <div className="col-md-6">
//                         <div className="user-box">
//                           <input
//                             type="text"
//                             name="name"
//                             placeholder="Name *"
//                             value={formData.name}
//                             onChange={handleChange}
//                             required
//                           />
//                         </div>
//                       </div>
//                       <div className="col-md-6">
//                         <div className="user-box">
//                           <input
//                             type="email"
//                             name="email"
//                             placeholder="Email *"
//                             value={formData.email}
//                             onChange={handleChange}
//                             required
//                           />
//                         </div>
//                       </div>
//                       <div className="col-12">
//                         <div className="user-box">
//                           <input
//                             ref={phoneRef}
//                             type="tel"
//                             placeholder="Phone *"
//                             required
//                           />
//                         </div>
//                       </div>

//                       <div className="col-12" style={{ marginTop: "-26px" }}>
//                         <label
//                           style={{
//                             display: "flex",
//                             alignItems: "flex-start",
//                             gap: "6px",
//                             fontSize: "10px",
//                             lineHeight: "1.4",
//                             cursor: "pointer",
//                             marginTop: "0",
//                           }}
//                         >
//                           <input
//                             type="checkbox"
//                             name="consent"
//                             checked={formData.consent}
//                             onChange={handleChange}
//                             required
//                             style={{ marginTop: "2px" }}
//                           />
//                           <span>
//                             I agree and authorize team to contact me. This will
//                             override the registry with DNC / NDNC also contact me
//                             via email, sms, whatsapp and call
//                           </span>
//                         </label>
//                       </div>

//                       <div className="col-12 text-center mt-4">
//                         <button type="submit" className="SubmitBtn">
//                           Submit <span>→</span>
//                         </button>
//                       </div>
//                     </div>
//                   </form>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <ToastContainer position="top-right" theme="colored" />
//     </>
//   );
// };

// export default Login;


import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import intlTelInput from "intl-tel-input";
import "intl-tel-input/build/css/intlTelInput.css";
import "../assets/style/login.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import logo from "../assets/images/logo02.png";
import PopDeskImage from "../assets/images/popdeskimage002.webp";
import PopMobImage from "../assets/images/popmobimage002.webp";

const Login = () => {

  const phoneRef = useRef(null);
  const itiRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {

    AOS.init({
      duration: 1000,
      once: true
    });

    if (phoneRef.current) {

      itiRef.current = intlTelInput(phoneRef.current, {
        initialCountry: "in",
        separateDialCode: false,
        nationalMode: true,
        allowDropdown: true,
        autoPlaceholder: "polite",
        utilsScript:
          "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.19/js/utils.js",
      });

    }

  }, []);

  const handleSubmit = async (e) => {

    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    let mobileNumber = "";

    if (itiRef.current) {
      mobileNumber = itiRef.current.getNumber();
    }

    if (!mobileNumber || mobileNumber.length < 8) {
      mobileNumber = phoneRef.current.value;
    }

    formData.set("mobile", mobileNumber);
    formData.append("countrycode", "+91");
    formData.append("source", "Website Popup");

    try {

      const res = await fetch("/api/db_controller/api.php", {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      console.log("API RESPONSE:", data);
if (data.status === "success") {

  toast.success("Lead Submitted Successfully");

  form.reset();

  // CLOSE MODAL
  const modalElement = document.getElementById("enqueryFormPopup");
  const modalInstance = bootstrap.Modal.getInstance(modalElement);
  if (modalInstance) {
    modalInstance.hide();
  }

  setTimeout(() => {
    navigate("/thank-you", { state: { success: true } });
  }, 1200);

} else {

        toast.error(data.message || "Lead not saved");

      }

    } catch (err) {

      console.error("Submit error:", err);
      toast.error("Server connection error");

    }

  };

  return (
    <>

      <ToastContainer position="top-right" autoClose={3000} />

      <div className="modal fade" id="enqueryFormPopup" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content customModal">

            <button
              type="button"
              className="btn-close Close_btn"
              data-bs-dismiss="modal"
            ></button>

            <div className="modal-body p-0">

              <div className="row g-0">

                {/* LEFT IMAGE */}

                <div className="col-lg-6 d-none d-lg-block">
                  <img src={PopDeskImage} className="imgheight" alt="popup" />
                </div>

                <div className="col-12 d-block d-lg-none">
                  <img src={PopMobImage} className="imgheight" alt="popup" />
                </div>

                {/* FORM */}

                <div className="col-lg-6 formSection p-3">

                  <div className="poplogo text-center mb-4">
                    <img src={logo} width="110" alt="logo" />
                  </div>

                  <h4 className="formheading">Get In Touch</h4>

                  <form onSubmit={handleSubmit}>

                    <div className="row">

                      <div className="col-md-6">
                        <div className="user-box">
                          <input
                            type="text"
                            name="name"
                            placeholder="Name *"
                            required
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="user-box">
                          <input
                            type="email"
                            name="email"
                            placeholder="Email *"
                            required
                          />
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="user-box">
                          <input
                            ref={phoneRef}
                            id="phone"
                            type="tel"
                            name="mobile"
                            placeholder="Phone *"
                            required
                          />
                        </div>
                      </div>

                      <div className="col-12" style={{ marginTop: "-26px" }}>

                        <label
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "6px",
                            fontSize: "10px",
                            lineHeight: "1.4",
                            cursor: "pointer",
                          }}
                        >

                          <input
                            type="checkbox"
                            defaultChecked
                            required
                            style={{ marginTop: "2px" }}
                          />

                          <span>
                            I agree and authorize team to contact me. This will override
                            the registry with DNC / NDNC also contact me via email,
                            sms, whatsapp and call
                          </span>

                        </label>

                      </div>

                      <div className="col-12 text-center mt-4">

                        <button type="submit" className="SubmitBtn">
                          Submit <span>→</span>
                        </button>

                      </div>

                    </div>

                  </form>

                </div>

              </div>

            </div>
          </div>
        </div>
      </div>

    </>
  );
};

export default Login;