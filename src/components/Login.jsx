import React from "react";
import { TiTick } from "react-icons/ti";
import "./Login.css";
import { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const Login = () => {
  const [Email, setEmail] = useState();
  const [Password, setPassword] = useState();

  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handlleLogin = () => {
    console.log(Email, Password);
  };

  return (
    <div className="Login_page">
      <div className="Login_container">
        <section className="Login_wrapper">
          <div className="Login_header">
            <h1>Login</h1>
          </div>

          <input
            type="Email"
            placeholder="Email"
            value={Email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
          <div className="Eye_Image">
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

          <div className="Button_Container">
            <button onClick={handlleLogin}>Login</button>
            <div className="Image_holder">
              <article className="Image_tick">
                <TiTick className="Image" />
              </article>
              <p>Remember me</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Login;
