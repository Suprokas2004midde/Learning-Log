import React, { useState } from "react";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";

const LoginForm = ({ setloggedin }) => {
  const [formdata, setformdata] = useState({ email: "", password: "" });
  const [showpass, setshowpass] = useState(false);
  const navigate = useNavigate();

  function changeHandler(event) {
    setformdata((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  }

  function submitHandler(event) {
    event.preventDefault();
    setloggedin(true);
    console.log("The Login info: ");
    console.log(formdata);
    toast.success("Logged in");
    navigate("/dashboard");
  }

  return (
    <div>
      <form
        onSubmit={submitHandler}
        className="flex flex-col w-full gap-y-4 mt-6"
      >
        <label className="w-full">
          <p className="text-[0.875rem] text-white/90 mb-1 leading-[1.375rem] font-medium">
            Email Address <sup className="text-pink-300">*</sup>
          </p>
          <input
            type="email"
            value={formdata.email}
            name="email"
            onChange={changeHandler}
            placeholder="Enter Email-id"
            className="bg-white/10 backdrop-blur-sm rounded-[0.5rem] text-white w-full p-[12px] border border-white/30 placeholder-white/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent hover:bg-white/15 hover:shadow-md"
          />
        </label>
        <label className="w-full relative">
          <p className="text-[0.875rem] text-white/90 mb-1 leading-[1.375rem] font-medium">
            Password <sup className="text-pink-300">*</sup>
          </p>
          <input
            type={showpass ? "text" : "password"}
            value={formdata.password}
            name="password"
            onChange={changeHandler}
            placeholder="Enter Password"
            className="bg-white/10 backdrop-blur-sm rounded-[0.5rem] text-white w-full p-[12px] pr-12 border border-white/30 placeholder-white/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent hover:bg-white/15 hover:shadow-md"
          />
          <span
            onClick={() => setshowpass((prev) => !prev)}
            className="absolute right-3 top-[43px] z-[10] cursor-pointer text-white/70 hover:text-white transition-all duration-300 hover:scale-110"
          >
            {showpass ? (
              <IoEyeOffOutline fontSize={24} />
            ) : (
              <IoEyeOutline fontSize={24} />
            )}
          </span>

          <Link
            to="#"
            className="text-xs mt-1 text-amber-50 max-w-max ml-auto hover:text-blue-300 transition-colors duration-300"
          >
            <p>Forgot Password</p>
          </Link>
        </label>
        <button
          type="submit"
          className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-[8px] font-medium text-white px-[12px] py-[8px] mt-6 transition-all duration-300 hover:from-yellow-500 hover:to-orange-600 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] border-none"
        >
          Sign in
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
