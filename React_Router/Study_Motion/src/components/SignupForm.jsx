import { useState } from "react";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const SignupForm = ({ setloggedin }) => {
  const navigate = useNavigate();
  const [usertype, setusertype] = useState("student");
  const [formdata, setformdata] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmpassword: "",
  });
  const [showpass, setshowpass] = useState(false);
  const [conpass, setconpass] = useState(false);

  function handelUser(type) {
    setusertype(type);
  }

  function changeHandler(event) {
    setformdata((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  }

  function submitHandler(event) {
    event.preventDefault();
    if (formdata.password !== formdata.confirmpassword) {
      toast.error("Password do not match");
    } 
    else {
      const finalData ={...formdata,usertype}
      console.log("The Sign-up info is: ");
      console.log(finalData);
      setloggedin(true);
      toast.success("Account Created Successfully");
      navigate("/dashboard");
    }
  }

  return (
    <div>
      <div className="flex bg-white/10 backdrop-blur-sm p-1 gap-x-1 my-6 rounded-full max-w-max border border-white/20">
        <button
          onClick={()=>handelUser("student")}
          className={`py-2 px-5 rounded-full transition-all duration-300 font-medium ${
            usertype === "student"
              ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg"
              : "text-white/70 hover:bg-white/20 hover:text-white"
          }`}
        >
          Student
        </button>
        <button
          onClick={()=>handelUser("instructor")}
          className={`py-2 px-5 rounded-full transition-all duration-300 font-medium ${
            usertype === "instructor"
              ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg"
              : "text-white/70 hover:bg-white/20 hover:text-white"
          }`}
        >
          Instructor
        </button>
      </div>
      <form
        onSubmit={submitHandler}
        className="flex flex-col w-full gap-y-4 mt-6"
      >
        <div className="flex gap-x-4">
          <label className="w-full">
            <p className="text-[0.875rem] text-white/90 mb-1 leading-[1.375rem] font-medium">
              First Name <sup className="text-pink-300">*</sup>
            </p>
            <input
              required
              type="text"
              name="firstname"
              placeholder="Enter your name"
              value={formdata.firstname}
              onChange={changeHandler}
              className="bg-white/10 backdrop-blur-sm rounded-[0.5rem] text-white w-full p-[12px] border border-white/30 placeholder-white/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent hover:bg-white/15 hover:shadow-md"
            />
          </label>
          <label className="w-full">
            <p className="text-[0.875rem] text-white/90 mb-1 leading-[1.375rem] font-medium">
              Last Name <sup className="text-pink-300">*</sup>
            </p>
            <input
              required
              type="text"
              name="lastname"
              placeholder="Enter your name"
              value={formdata.lastname}
              onChange={changeHandler}
              className="bg-white/10 backdrop-blur-sm rounded-[0.5rem] text-white w-full p-[12px] border border-white/30 placeholder-white/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent hover:bg-white/15 hover:shadow-md"
            />
          </label>
        </div>
        <div>
          <label className="w-full">
            <p className="text-[0.875rem] text-white/90 mb-1 leading-[1.375rem] font-medium">
              Email id <sup className="text-pink-300">*</sup>
            </p>
            <input
              required
              type="text"
              name="email"
              placeholder="Enter your email"
              value={formdata.email}
              onChange={changeHandler}
              className="bg-white/10 backdrop-blur-sm rounded-[0.5rem] text-white w-full p-[12px] border border-white/30 placeholder-white/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent hover:bg-white/15 hover:shadow-md"
            />
          </label>
        </div>
        <div className="flex gap-x-4">
          <label className="w-full relative">
            <p className="text-[0.875rem] text-white/90 mb-1 leading-[1.375rem] font-medium">
              password <sup className="text-pink-300">*</sup>
            </p>
            <input
              required
              type={showpass ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formdata.password}
              onChange={changeHandler}
              className="bg-white/10 backdrop-blur-sm rounded-[0.5rem] text-white w-full p-[12px] pr-12 border border-white/30 placeholder-white/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent hover:bg-white/15 hover:shadow-md"
            />
            <span
              className="absolute right-3 top-[43px] z-[10] cursor-pointer text-white/70 hover:text-white transition-all duration-300 hover:scale-110"
              onClick={() => setshowpass((prev) => !prev)}
            >
              {showpass ? (
                <IoEyeOffOutline fontSize={24} />
              ) : (
                <IoEyeOutline fontSize={24} />
              )}
            </span>
          </label>

          <label className="w-full relative">
            <p className="text-[0.875rem] text-white/90 mb-1 leading-[1.375rem] font-medium">
              Confirm password <sup className="text-pink-300">*</sup>
            </p>
            <input
              required
              type={conpass ? "text" : "password"}
              name="confirmpassword"
              placeholder="Confirm your password"
              value={formdata.confirmpassword}
              onChange={changeHandler}
              className="bg-white/10 backdrop-blur-sm rounded-[0.5rem] text-white w-full p-[12px] pr-12 border border-white/30 placeholder-white/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent hover:bg-white/15 hover:shadow-md"
            />
            <span
              className="absolute right-3 top-[43px] z-[10] cursor-pointer text-white/70 hover:text-white transition-all duration-300 hover:scale-110"
              onClick={() => setconpass((prev) => !prev)}
            >
              {conpass ? (
                <IoEyeOffOutline fontSize={24} />
              ) : (
                <IoEyeOutline fontSize={24} />
              )}
            </span>
          </label>
        </div>
        <button
          type="submit"
          className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-[8px] font-medium text-white px-[12px] py-[8px] mt-6 transition-all duration-300 hover:from-yellow-500 hover:to-orange-600 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] border-none"
        >
          Create Account
        </button>
      </form>
    </div>
  );
};

export default SignupForm;
