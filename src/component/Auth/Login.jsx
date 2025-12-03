import React, { useState } from "react";

const Login = ({handleLogin}) => {
const [password , setPasseord] = useState( "");
const [email , setEmail] = useState( "");

    function handleSubmit(e) {
        e.preventDefault();
        // console.log("email is , " , email);
        // console.log("password is , " , password);
        handleLogin(email , password); 
        // setEmail("");
        // setPasseord("")
    }
  return (
    <>
      <div className="flex justify-center items-center h-screen w-screen gap-4 ">
        <div className="flex flex-col border-2 border-emerald-500 rounded-xl p-4 gap-4 h-4/5 w-1/4 justify-center items-center">
          <h1 className="text-3xl font-bold rounded-lg p-4 gap-4">
            Login Page
          </h1>
          <form className="flex flex-col justify-center items-center" onSubmit={handleSubmit}>
            <input
            value={email}
              className="border-2 border-emerald-500 rounded-full p-2 mt-5 gap-4 place-holder:bg-transparent"
              type="email"
              required
              placeholder="Email"
              onChange={(e)=>
              {
                setEmail(e.target.value);
              }}
            />
            <input
            value={password}
              className="border-2 border-emerald-500 rounded-full p-2 mt-5 gap-4"
              type="password"
              required
              placeholder="Password"
              onChange={(e)=>
              {
                setPasseord(e.target.value);
              }}
            />
            <button className="mt-5 h-10 w-20 Login">Log in</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
