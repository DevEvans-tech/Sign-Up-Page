import React, { useState } from "react";
import "./SignUp.css";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const SignUp = () => {
  const [FirstName, setFirstName] = useState();
  const [LastName, setLastName] = useState();
  const [UserName, setUserName] = useState();
  const [Email, setEmail] = useState();
  const [Password, setPassword] = useState();
  const [ConfirmPassword, setConfirmPassword] = useState();

  const [showPassword, setShowPassword] = useState(false);
  const [showCPassword, setShowCPassword] = useState();
  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleCPassword = () => {
    setShowCPassword((prev) => !prev);
  };

  const handleSignUp = () => {
    console.log(
      FirstName,
      LastName,
      UserName,
      Email,
      Password,
      ConfirmPassword
    );
  };

  return (
    <div className="Sign_up_container">
      <section className="Sign_up_wrapper">
        <div className="Sign_header">
          <h1>Sign Up</h1>
        </div>
        <div className="Name_Holder">
          <input
            type="text"
            placeholder="First Name"
            value={FirstName}
            onChange={(e) => {
              setFirstName(e.target.value);
            }}
          />
          <input
            type="text"
            placeholder="Last Name"
            value={LastName}
            onChange={(e) => {
              setLastName(e.target.value);
            }}
          />
        </div>

        <input
          type="text"
          placeholder="Username"
          value={UserName}
          onChange={(e) => {
            setUserName(e.target.value);
          }}
        />
        <input
          type="Email"
          placeholder="Email"
          value={Email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <div className="Eye_Image_Holder">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={Password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
          {showPassword ? (
            <FaRegEye onClick={togglePassword} />
          ) : (
            <FaRegEyeSlash onClick={togglePassword} />
          )}
        </div>

        <div className="Eye_Image_Holder">
          <input
            type={showCPassword ? "text" : "password"}
            placeholder="Confirm password"
            value={ConfirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
            }}
          />
          {showCPassword ? (
            <FaRegEye onClick={toggleCPassword} />
          ) : (
            <FaRegEyeSlash onClick={toggleCPassword} />
          )}
        </div>

        <div className="Button_container">
          <button onClick={handleSignUp}>Sign up</button>
          <p>
            Already have an account? <span>Log in</span>
          </p>
        </div>
      </section>
    </div>
  );
};

export default SignUp;
