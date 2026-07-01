

import React from "react";
import { Link, useLocation } from "react-router-dom";

const ThankYou = () => {
  const location = useLocation();
  const success = location.state?.success ?? true;

  return (
    <section className="py-5 mt-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-7 text-center">

            <div className="p-5 border rounded shadow-sm bg-white">
              {success ? (
                <>
                  <i className="fa-solid fa-circle-check fa-4x text-success mb-4"></i>
                  <h1 className="mb-3">Thank You!</h1>
                  <p className="lead">
                    Your request has been successfully submitted.
                    <br />
                    Our team will contact you shortly.
                  </p>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-circle-xmark fa-4x text-danger mb-4"></i>
                  <h1 className="mb-3">Oops!</h1>
                  <p className="lead">
                    Something went wrong.
                    <br />
                    Please try again later.
                  </p>
                </>
              )}

            <Link
  to="/"
  className="btn mt-4"
  style={{
    backgroundColor: "#6e7b47",
    color: "#fff",
    border: "none",
    padding: "10px 26px",
  }}
>
  Back to Home  <span>→</span>
</Link>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ThankYou;
