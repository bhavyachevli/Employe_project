import React from "react";
import Header from "./other/Header";
import CreateTask from "./other/CreateTask";
import AllTask from "./other/AllTask";

const AdmindasBoard = () => {
  return (
    <>
        <div className="p-7 h-screen w-screen">
            <Header />
            <CreateTask />
            <AllTask />
        </div>
    </>
  );
};

export default AdmindasBoard;
