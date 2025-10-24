import { Link } from "react-router";
import logo from "../assets/logo.png";
import { toast } from "react-toastify";

const Navbar = ({ islogged, setislogged }) => {
  return (
    <div className="flex justify-between items-center w-11/12 max-w-[1160px] py-4 mx-auto bg-white/10 backdrop-blur-md rounded-lg mt-4 px-6 shadow-lg transition-all duration-300 hover:shadow-xl">
      <div>
        <Link
          to="/"
          className="transition-transform duration-300 hover:scale-105"
        >
          <img
            src={logo}
            alt="logo"
            width={160}
            loading="lazy"
            className="filter"
          />
        </Link>
      </div>

      <div>
        <nav className="hidden md:block">
          <ul className="text-white flex gap-x-6">
            <li>
              <Link
                to="/"
                className="hover:text-yellow-300 transition-colors duration-300 px-3 py-2 rounded-md hover:bg-white/10"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/"
                className="hover:text-yellow-300 transition-colors duration-300 px-3 py-2 rounded-md hover:bg-white/10"
              >
                Contact
              </Link>
            </li>

            <li>
              <Link
                to="/"
                className="hover:text-yellow-300 transition-colors duration-300 px-3 py-2 rounded-md hover:bg-white/10"
              >
                About
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="flex items-center gap-x-4">
        {!islogged && (
          <Link to="/login">
            <button className="bg-white/20 text-white py-[8px] px-[12px] rounded-[8px] border border-white/30 transition-all duration-300 hover:bg-white/30 hover:scale-105 hover:shadow-md backdrop-blur-sm">
              Login
            </button>
          </Link>
        )}
        {!islogged && (
          <Link to="/signup">
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-[8px] px-[12px] rounded-[8px] border-none transition-all duration-300 hover:from-yellow-500 hover:to-orange-600 hover:scale-105 hover:shadow-lg font-medium">
              Sign up
            </button>
          </Link>
        )}
        {islogged && (
          <Link to="/">
            <button
              onClick={() => {
                setislogged(false);
                toast.success("Logged Out");
              }}
              className="bg-white/20 text-white py-[8px] px-[12px] rounded-[8px] border border-white/30 transition-all duration-300 hover:bg-red-500/80 hover:scale-105 hover:shadow-md backdrop-blur-sm"
            >
              LogOut
            </button>
          </Link>
        )}
        {islogged && (
          <Link to="/dashboard">
            <button className="bg-gradient-to-r from-green-400 to-blue-500 text-white py-[8px] px-[12px] rounded-[8px] border-none transition-all duration-300 hover:from-green-500 hover:to-blue-600 hover:scale-105 hover:shadow-lg font-medium">
              Dashboard
            </button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
