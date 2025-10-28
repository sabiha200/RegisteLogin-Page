import React, { useState } from "react";
import { signuplogin } from "../assets/Services/api";
import { toast, ToastContainer } from "react-toastify";

const LogIn = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await signuplogin.login({
        username: name,
        password: password,
      });
      console.log(res.data);
      console.log(res.data.accessToken)
      toast.success(res.message);
    } catch (error) {
      console.error("Error response:", error.response?.data.message);
    }
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <ToastContainer
        position="top-center"
        autoClose={5000}
        closeOnClick={false}
        rtl={false}
        pauseOnHover
        theme="dark"
      />
      <div className="w-xl h-80 items-center">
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
          <button className="items-center bg-amber-900 p-4 text-white cursor-pointer"  onClick={handleLogin}>
            Log IN
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
