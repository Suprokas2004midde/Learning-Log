import React from 'react'
import Template from '../components/Template'
import Signupimg from '../assets/sign_up.jpg'

const Signup = ({ setislogged }) => {
  return (
    <div>
      <Template
        title="Join the Study Motion for free with Million Coders"
        desc1="Build skills for today, tomorrow, and beyond."
        desc2="Education to future-proof your career."
        image={Signupimg}
        formtype="signup"
        setloggedin={setislogged}
      />
    </div>
  );
};

export default Signup;
