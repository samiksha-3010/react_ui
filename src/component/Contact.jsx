
// import React, { useEffect, useRef, useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import intlTelInput from "intl-tel-input";
// import "intl-tel-input/build/css/intlTelInput.css";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import "../assets/style/contact.css";


// // Images Import
// import element02 from "../assets/images/element02.png";
// import contactImg from "../assets/images/contct.jpg";

// const Contact = () => {
//   const phoneRef = useRef(null);
//   const itiRef = useRef(null);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//   });

//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });

//     if (phoneRef.current) {
//       itiRef.current = intlTelInput(phoneRef.current, {
//         initialCountry: "in",
//         nationalMode: true,
//         separateDialCode: false,
//         autoPlaceholder: "polite",
//       });
//     }
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     /* ================= VALIDATIONS ================= */

//     // Name
//     if (!form.name.trim()) {
//       toast.error("Name is required");
//       return;
//     }
//     if (!/^[a-zA-Z ]{2,50}$/.test(form.name.trim())) {
//       toast.error("Name should contain only letters ");
//       return;
//     }

//     // Email
//     if (!form.email.trim()) {
//       toast.error("Email is required");
//       return;
//     }
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
//       toast.error("Please enter a valid email address");
//       return;
//     }
//     // Mobile (India – 10 digits)
//     const rawNumber = phoneRef.current.value.replace(/\D/g, "");
//     if (!rawNumber) {
//       toast.error("Mobile number is required");
//       return;
//     }
//     if (!/^[6-9]\d{9}$/.test(rawNumber)) {
//       toast.error("Enter a valid 10-digit Indian mobile number");
//       return;
//     }

//     /* ================= UTM PARAMETERS ================= */

//     const searchParams = new URLSearchParams(location.search);
//     const utmData = {
//       utm_source: searchParams.get("utm_source"),
//       utm_medium: searchParams.get("utm_medium"),
//       utm_campaign: searchParams.get("utm_campaign"),
//       utm_term: searchParams.get("utm_term"),
//       utm_content: searchParams.get("utm_content"),
//     };

//     /* ================= PAYLOAD ================= */

//     const payload = {
//       name: form.name.trim(),
//       email: form.email.trim(),
//       mobile: rawNumber,
//       ...utmData,
//     };

//     /* ================= API CALL ================= */

//     try {
//       const res = await fetch("http://localhost:5000/api/contact", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) throw new Error("API Error");

//       await res.json();

//       toast.success("Message sent successfully!", {
//         onClose: () => navigate("/thanku-you"),
//         autoClose: 2000,
//       });

//       setForm({ name: "", email: "" });
//       phoneRef.current.value = "";
//     } catch (error) {
//       console.error(" API Error:", error);
//       toast.error("Failed to send message");
//     }
//   };

//   return (
//     <section className="moreInformation-wrp" id="ContactUs">
//       <div className="row g-0">
//         {/* LEFT IMAGE */}
//         <div className="col-lg-6 col-12">
//           <div className="moreInformation-lhs" data-aos="fade-right">
//             <img src={contactImg} alt="Contact" />
//           </div>
//         </div>

//         {/* RIGHT FORM */}
//         <div className="col-lg-6 col-12">
//           <div className="moreInformation-rhs">
//             <div className="text-center mb-4">
//               <h2>Contact Us</h2>
//               <img src={element02} width={140} alt="element" />
//               <p>Get in touch for more information.</p>
//             </div>

//             <form className="login-box" onSubmit={handleSubmit}>
//               <div className="user-box">
//                 <input
//                   type="text"
//                   name="name"
//                   value={form.name}
//                   onChange={handleChange}
//                   required
//                 />
//                 <label>Name *</label>
//               </div>

//               <div className="user-box">
//                 <input
//                   type="email"
//                   name="email"
//                   value={form.email}
//                   onChange={handleChange}
//                   required
//                 />
//                 <label>Email *</label>
//               </div>

//               <div className="user-box phone-field">
//                 <input
//                   ref={phoneRef}
//                   type="tel"
//                   placeholder=""
//                   required
//                 />
//                 <label>Phone *</label>
//               </div>

//               <div className="consentBox">
//                 <label>
//                   <input type="checkbox" defaultChecked required />
//                   <span>
//                  I agree and authorize team to contact me. This will override the registry
//                              with DNC / NDNC also contact me via email, sms, whatsapp and call
//                   </span>
//                 </label>
//               </div>

//               <div className="text-center mt-4 ">
//                 <button type="submit" id="uniqueSubmitBtn">
//                   Submit <span>→</span>
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>

//       <ToastContainer position="top-right" theme="colored" />
//     </section>
//   );
// };

// export default Contact;



// import React, { useEffect, useRef, useState } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import intlTelInput from "intl-tel-input";
// import "intl-tel-input/build/css/intlTelInput.css";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import "../assets/style/contact.css";

// // Images Import
// import element02 from "../assets/images/element02.png";
// import contactImg from "../assets/images/contct.jpg";

// const Contact = () => {
//   const phoneRef = useRef(null);
//   const itiRef = useRef(null);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//   });

//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });

//     if (phoneRef.current) {
//       itiRef.current = intlTelInput(phoneRef.current, {
//         initialCountry: "in",
//         nationalMode: true,
//         separateDialCode: false,
//         autoPlaceholder: "polite",
//       });
//     }
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Name validation
//     if (!form.name.trim()) {
//       toast.error("Name is required");
//       return;
//     }

//     if (!/^[a-zA-Z ]{2,50}$/.test(form.name.trim())) {
//       toast.error("Name should contain only letters");
//       return;
//     }

//     // Email validation
//     if (!form.email.trim()) {
//       toast.error("Email is required");
//       return;
//     }

//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
//       toast.error("Please enter a valid email address");
//       return;
//     }

//     // Phone validation
//     const rawNumber = phoneRef.current.value.replace(/\D/g, "");

//     if (!rawNumber) {
//       toast.error("Mobile number is required");
//       return;
//     }

//     if (!/^[6-9]\d{9}$/.test(rawNumber)) {
//       toast.error("Enter a valid 10-digit Indian mobile number");
//       return;
//     }

//     toast.success("Form submitted successfully!");

//     // Reset form
//     setForm({
//       name: "",
//       email: "",
//     });

//     phoneRef.current.value = "";
//   };

//   return (
//     <section className="moreInformation-wrp" id="ContactUs">
//       <div className="row g-0">

//         {/* LEFT IMAGE */}
//         <div className="col-lg-6 col-12">
//           <div className="moreInformation-lhs" data-aos="fade-right">
//             <img src={contactImg} alt="Contact" />
//           </div>
//         </div>

//         {/* RIGHT FORM */}
//         <div className="col-lg-6 col-12">
//           <div className="moreInformation-rhs">
//             <div className="text-center mb-4">
//               <h2>Contact Us</h2>
//               <img src={element02} width={140} alt="element" />
//               <p>Get in touch for more information.</p>
//             </div>

//             <form className="login-box" onSubmit={handleSubmit}>

//               <div className="user-box">
//                 <input
//                   type="text"
//                   name="name"
//                   value={form.name}
//                   onChange={handleChange}
//                   required
//                 />
//                 <label>Name *</label>
//               </div>

//               <div className="user-box">
//                 <input
//                   type="email"
//                   name="email"
//                   value={form.email}
//                   onChange={handleChange}
//                   required
//                 />
//                 <label>Email *</label>
//               </div>

//               <div className="user-box phone-field">
//                 <input
//                   ref={phoneRef}
//                   type="tel"
//                   placeholder=""
//                   required
//                 />
//                 <label>Phone *</label>
//               </div>

//               <div className="consentBox">
//                 <label>
//                   <input type="checkbox" defaultChecked required />
//                   <span>
//                     I agree and authorize team to contact me. This will override the registry
//                     with DNC / NDNC also contact me via email, sms, whatsapp and call
//                   </span>
//                 </label>
//               </div>

//               <div className="text-center mt-4">
//                 <button type="submit" id="uniqueSubmitBtn">
//                   Submit <span>→</span>
//                 </button>
//               </div>

//             </form>
//           </div>
//         </div>

//       </div>

//       <ToastContainer position="top-right" theme="colored" />
//     </section>
//   );
// };

// export default Contact;
import React, { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import intlTelInput from "intl-tel-input";
import "intl-tel-input/build/css/intlTelInput.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import "../assets/style/contact.css";

import element02 from "../assets/images/element02.png";
import contactImg from "../assets/images/contct.jpg";

const Contact = () => {

  const phoneRef = useRef(null);
  const itiRef = useRef(null);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
  });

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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const rawNumber = phoneRef.current.value.replace(/\D/g, "");

    if (!form.name || !form.email || !rawNumber) {
      toast.error("All fields are required");
      return;
    }

    const formData = new FormData();

    let mobileNumber = "";

    if (itiRef.current) {
      mobileNumber = itiRef.current.getNumber();
    }

    if (!mobileNumber || mobileNumber.length < 8) {
      mobileNumber = phoneRef.current.value;
    }

    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("mobile", mobileNumber);
    formData.append("countrycode", "+91");
    formData.append("source", "Website Contact Form");

    try {

      const res = await fetch("/api/db_controller/api.php", {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      console.log("API RESPONSE:", data);

      if (data.status === "success") {

        toast.success("Lead Submitted Successfully");

        setForm({
          name: "",
          email: ""
        });

        phoneRef.current.value = "";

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

    <section className="moreInformation-wrp" id="ContactUs">

      <div className="row g-0">

        {/* LEFT IMAGE */}

        <div className="col-lg-6 col-12">
          <div className="moreInformation-lhs" data-aos="fade-right">
            <img src={contactImg} alt="Contact" />
          </div>
        </div>

        {/* RIGHT FORM */}

        <div className="col-lg-6 col-12">

          <div className="moreInformation-rhs">

            <div className="text-center mb-4">
              <h2>Contact Us</h2>
              <img src={element02} width={140} alt="element" />
              <p>Get in touch for more information.</p>
            </div>

            <form className="login-box" onSubmit={handleSubmit}>

              <div className="user-box">
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <label>Name *</label>
              </div>

              <div className="user-box">
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                <label>Email *</label>
              </div>

              <div className="user-box phone-field">
                <input
                  ref={phoneRef}
                  type="tel"
                  name="mobile"
                  required
                />
                <label>Phone *</label>
              </div>

              <div className="consentBox">

                <label>
                  <input type="checkbox" defaultChecked required />

                  <span>
                    I agree and authorize team to contact me. This will override
                    the registry with DNC / NDNC also contact me via email,
                    sms, whatsapp and call
                  </span>

                </label>

              </div>

              <div className="text-center mt-4">

                <button type="submit">
                  Submit <span>→</span>
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>

      <ToastContainer position="top-right" autoClose={3000} />

    </section>

  );

};

export default Contact;