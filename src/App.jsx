import React, { useState } from "react";
import Login from "./component/Auth/Login";
import EmployeDashboard from "./component/Auth/Dashboard/EmployeDashboard";
import AdmindasBoard from "./component/Auth/Dashboard/AdmindasBoard";
import { GetLocalStoage, SetLocalStoage } from "./utils/LocalStorege";

const App = () => {
  const [user, setUser] = useState(null);

  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "123") {
      setUser("admin");
      console.log(user);
    } else if (email == "user@me.com" && password == "123") {
      console.log("employee logged in");
      setUser("employee");
      console.log(user);
    } else {
      console.log("Invalid credentials");
    }
  };
  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : " "}
      {user === "admin" ? <AdmindasBoard /> : <EmployeDashboard />}
      {/* <EmployeDashboard />
    <AdmindasBoard /> */}
    </>
  );
};

export default App;
