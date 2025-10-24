import React from "react";
import bgv from "../assets/background_vector.jpg";
import Login from "../pages/Login";
import SignupForm from "../components/SignupForm";
import LoginForm from "../components/LoginForm";
import { FcGoogle } from "react-icons/fc";

const Template = ({ title, desc1, desc2, image, formtype, setloggedin }) => {
  return (
    <div className="flex justify-between w-11/12 max-w-[1160px] py-12 mx-auto gap-x-12 gap-y-0 animate-fadeIn">
      <div className="w-11/12 max-w-[450px] mx-0">
        <h1 className="text-white text-[1.875rem] font-semibold leading-[2.375rem] mb-4">
          {title}
        </h1>
        <p className="text-[1.125rem] leading-[1.625rem] mt-4 text-white/80">
          <span className="text-white/90">{desc1}</span>
          <br />
          <span className="text-blue-200 italic">{desc2}</span>
        </p>

        {formtype === "signup" ? (
          <SignupForm setloggedin={setloggedin} />
        ) : (
          <LoginForm setloggedin={setloggedin} />
        )}

        <div className="flex w-full items-center my-4 gap-x-2">
          <div className="w-full h-[1px] bg-white/30"></div>
          <p className="text-white/60 font-medium leading-[1.375rem] px-2">
            OR
          </p>
          <div className="w-full h-[1px] bg-white/30"></div>
        </div>

        <button className="w-full flex justify-center items-center rounded-[8px] font-medium text-white border border-white/30 px-[12px] py-[8px] gap-x-2 mt-6 bg-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:scale-[1.02] hover:shadow-lg">
          <FcGoogle />
          Sign in with Google
        </button>
      </div>

      <div className="relative w-11/12 max-w-[450px]">
        <img
          src={bgv}
          alt="background_vector"
          width={558}
          height={504}
          loading="lazy"
          className="absolute -top-4 right-4 opacity-50 rounded-2xl transition-transform duration-700 hover:scale-105"
        />
        <img
          src={image}
          alt={formtype}
          width={558}
          height={504}
          loading="lazy"
          className="absolute -top-7 right-7 rounded-2xl shadow-2xl transition-all duration-500 hover:shadow-3xl hover:scale-[1.02] border-2 border-white/20"
        />
      </div>
    </div>
  );
};

export default Template;
