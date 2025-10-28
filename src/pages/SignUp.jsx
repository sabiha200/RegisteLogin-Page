import React, { useState } from "react";
import { signuplogin } from "../assets/Services/api";
import { toast, ToastContainer } from "react-toastify";

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleClick = async () => {
    try {
      const res = await signuplogin.signup({
        username: name,
        email: email,
        password: password,
      });
      console.log(res.message);
      toast.success(res.message)
    } catch (error) {
        toast.error(error.response.data.message);
      console.error("Error response:", error.response?.data.message);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <ToastContainer
        position="top-center"
        autoClose={5000}
        closeOnClick={false}
        rtl={false}
        pauseOnHover
        theme="dark"
      />
      <div className="w-xl h-80 ">
        <div className="border-amber-950 bg-amber-100 p-10 items-center">
          <p>Name</p>
          <input
            className="w-96 outline-0 bg-white"
            type="text"
            placeholder="name"
            onChange={(e) => setName(e.target.value)}
            value={name}
          />
        </div>
        <div className="border-amber-950 bg-amber-100 p-10 items-center">
          <p>Gmail</p>
          <input
            className="w-96 outline-0 bg-white"
            type="email"
            placeholder="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
        </div>
        <div className="border-amber-950 bg-amber-100 p-10 items-center">
          <p>password</p>
          <input
            className="w-96 outline-0 bg-white"
            type="password"
            placeholder="name"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </div>
        <div className="items-center">
          <button
            className="items-center bg-amber-900 p-4 text-white"
            onClick={handleClick}
          >
            SignUp
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
