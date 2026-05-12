import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { axiosinsance } from "../../helpers/axios.js";
// import { setLocale } from "yup";
import { ToastError, ToastSucess } from "../../helpers/Toast.js";


const Otp = () => {
  const { email } = useParams();
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  //   handleOpt funtion implement
  const handleOtp = async () => {
    try {
      setLoading(true);
      const response = await axiosinsance.post("/verifyotp", {
        email: email,
        otp: otp,
      });
      const { data } = response;

      navigate("/login");
      ToastSucess(data.message);
    } catch (error) {
      ToastError(error.response.data?.message);
      console.log("error from otp page");
    } finally {
      setLoading(false);
    }
  };

  //   handleresendOtp funtion implement
  const handleresendOtp = async () => {
    try {
      setLoading(true);
      const response = await axiosinsance.post("/resendOtp", {
        email: email,
      });
      const { data } = response;
      ToastSucess(data.message);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="max-w-md mx-auto border my-32 ">
        <form
          className="bg-white shadow-md rounded px-8 py-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2 text-center"
              htmlFor="otp"
            >
              OTP
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="otp"
              type="text"
              placeholder="Enter OTP"
              onChange={(e) => setOtp(e.target.value)}
            />
          </div>
          <div className="flex items-center justify-between">
            {loading ? (
              <button
                className="bg-teal-500 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                type="button"
              >
                loading ...
              </button>
            ) : (
              <button
                className="bg-teal-500 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                type="button"
                onClick={handleOtp}
              >
                Verify
              </button>
            )}

            <button
              className="inline-block align-baseline font-bold text-sm text-teal-500 hover:text-teal-800"
              onClick={handleresendOtp}
            >
              Resend OTP
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Otp;
